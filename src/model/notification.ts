import axios from 'axios';

import { NotificationAPI, NotificationPriority } from './enums.js';
import { Notification } from './types.js';

import { DummyAddonDependency } from '../accessory/base.js';

import { PLUGIN_NAME } from '../homebridge/settings.js';

import { strings } from '../i18n/i18n.js';

import { assert, isValid, printableValues } from '../tools/validation.js';

const DEFAULT_PUSH_ICON_URL = 'https://icons.getnotifyapp.com/icons/mt1lwzhb-coo64058.png';

const P1 = [0x53, 0x10, 0x10, 0x13, 0x02, 0x14, 0x5A, 0x12, 0x13, 0x5E];
const P2 = [0x09, 0x0A, 0x1E, 0x15, 0x00, 0x04, 0x07, 0x06, 0x0F, 0x0A];
const P3 = [0x59, 0x05, 0x1A, 0x1A, 0x18, 0x08, 0x1F, 0x0C, 0x1E, 0x02];

const AXIOS_TIMEOUT = 10000;

const EMERGENCY_RETRY = 5 * 60; // 5 minutes
const EMERGENCY_EXPIRE = 60 * 60; // 1 hour

export enum NotificationType {
  TRIGGER,
  RESET,
  SENSOR,
}

type NotificationContent = {
  title?: string,
  text?: string,
  priority?: NotificationPriority,
  retry?: number,
  expire?: number,
}

export class NotificationManager {

  public static new(dependency: DummyAddonDependency, notification?: Notification): NotificationManager | undefined {

    if (!notification || !assert(dependency.log, dependency.caller, notification, 'api')) {
      return;
    }

    if (!isValid(NotificationAPI, notification.api)) {
      dependency.log.warning(strings.notification.badAPI, dependency.caller, `'${notification.api}'`, printableValues(NotificationAPI));
      return;
    }

    let valid: boolean;
    switch (notification.api) {
    case NotificationAPI.PINGIE_NOTIFY:
      valid = assert(dependency.log, dependency.caller, notification, 'token', 'id');
      break;
    case NotificationAPI.PUSHOVER:
      valid = assert(dependency.log, dependency.caller, notification, 'token');
      break;
    }

    if (!notification.text?.trim().length && !notification.resetText?.trim().length && !notification.sensorText?.trim().length) {
      dependency.log.warning(strings.notification.missingText, dependency.caller, '\'text\', \'resetText\', \'sensorText\'');
      valid = false;
    }

    if (!valid) {
      return;
    }

    return new NotificationManager(dependency, notification);
  }

  private constructor(private readonly dependency: DummyAddonDependency, private readonly notification: Notification) {}

  public async notify(type: NotificationType): Promise<void> {

    const content: NotificationContent = {};

    switch(type) {
    case NotificationType.TRIGGER: {
      content.title = this.notification.title;
      content.text = this.notification.text;
      content.priority = this.notification.priority;
      break;
    }
    case NotificationType.RESET: {
      content.title = this.notification.resetTitle;
      content.text = this.notification.resetText;
      content.priority = this.notification.resetPriority;
      break;
    }
    case NotificationType.SENSOR: {
      content.title = this.notification.sensorTitle;
      content.text = this.notification.sensorText;
      content.priority = this.notification.sensorPriority;
      break;
    }
    }

    if (content.text === undefined) {
      return;
    }

    switch (this.notification.api) {
    case NotificationAPI.PINGIE_NOTIFY:
      await this.pingieNotify(content);
      break;
    case NotificationAPI.PUSHOVER:
      await this.pushover(content);
      break;
    }
  }

  private async pingieNotify(content: NotificationContent) {
    try {

      const endpoint = `https://push.getnotifyapp.com/notify-json/${this.notification.id}`;

      const payload: Record<string, string | undefined> = {
        text: content.text,
        title: content.title,
        groupType: this.notification.groupType,
        iconUrl: this.notification.iconURL ?? DEFAULT_PUSH_ICON_URL,
      };

      const response = await axios.post(endpoint, payload,
        {
          headers: { 'Content-Type': 'application/json' },
          params: { token: this.notification.token },
          timeout: AXIOS_TIMEOUT,
          maxRedirects: 0,
          validateStatus: (status) => status < 500,
        },
      );

      payload.token = this.notification.token.substring(0, Math.min(5, this.notification.token.length)) + '…';
      this.dependency.log.ifVerbose(`${endpoint}\n${JSON.stringify(payload)}\n${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        const errorMessage = `${strings.notification.pushError} - ${response?.data?.message ?? response?.data?.error ?? 'unknown error'}`;
        this.dependency.log.warning(errorMessage, this.dependency.caller);
      } else if (!this.dependency.disableLogging) {
        this.dependency.log.always(strings.notification.pushSuccess, this.dependency.caller);
      }

    } catch (error) {
      this.dependency.log.error(strings.notification.pushError, this.dependency.caller, `\n${error}`);
    }
  }

  private async pushover(content: NotificationContent) {

    if (!isValid(NotificationPriority, content.priority)) {
      this.dependency.log.warning(strings.notification.badPriority, this.dependency.caller, `'${content.priority}'`, printableValues(NotificationPriority));
      content.priority = undefined;
    }

    const key = Buffer.from(PLUGIN_NAME, 'utf8');
    const bytes = [...P2, ...P3, ...P1];
    const token = this.notification.id ?? String.fromCharCode(...bytes.map((byte, index) => byte ^ key[index % key.length]));

    try {

      const endpoint = 'https://api.pushover.net/1/messages.json';

      const params: Record<string, unknown> = {
        token,
        user: this.notification.token,
        title: content.title,
        message: content.text,
        priority: content.priority,
        retry: content.priority === NotificationPriority.HIGHEST ? ( content.retry ?? EMERGENCY_RETRY ) : undefined,
        expire: content.priority === NotificationPriority.HIGHEST ? ( content.expire ?? EMERGENCY_EXPIRE ) : undefined,
      };

      const response = await axios.post(endpoint, undefined,
        {
          headers: { 'Content-Type': 'application/json' },
          params,
          timeout: AXIOS_TIMEOUT,
        },
      );

      params.user = this.notification.token.substring(0, Math.min(5, this.notification.token.length)) + '…';
      this.dependency.log.ifVerbose(`${endpoint}\n${JSON.stringify(params)}\n${JSON.stringify(response.data)}`);

      if (response.status !== 200) {
        const errorMessage = `${strings.notification.pushError} - ${response?.data?.message ?? response?.data?.error ?? 'unknown error'}`;
        this.dependency.log.warning(errorMessage, this.dependency.caller);
      } else if (!this.dependency.disableLogging) {
        this.dependency.log.always(strings.notification.pushSuccess, this.dependency.caller);
      }

    } catch (error) {
      this.dependency.log.error(strings.notification.pushError, this.dependency.caller, `\n${error}`);
    }
  }
}