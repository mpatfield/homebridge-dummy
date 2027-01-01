const de = {

  accessory: {
    identifier: 'ID',
    timesOpenedReset: '%s open count has been reset', // accessory name
  },

  autoReset: {
    badType: '%s has invalid auto-reset type %s. Must be one of: %s', // accessory name, input, list of type names
    badUnits: '%s auto-reset has invalid time units %s. Must be one of: %s', // accessory name, input, list of unit names
    cancel: 'Cancelled auto-reset timer for %s', // accessory name
    cron: '%s starting auto-reset cronjob', // accessory name
    expired: '%s auto-reset timer expired while restarting. Returning to default state…', // accessory name
    invalidCron: '%s auto-reset has an invalid cron expression %s', // accessory name, cron string
    resume: '%s resuming auto-reset timer', // accessory name
    sunTime: '%s will reset at %s', // accessory name, time
    timeHours: '%s will reset in %s hours', // accessory name, number
    timeMilliseconds: '%s will reset in %s milliseconds', // accessory name, number
    timeMinutes: '%s will reset in %s minutes', // accessory name, number
    timeSeconds: '%s will reset in %s seconds', // accessory name, number
  },

  button: {
    doublePress: '%s was double pressed', // accessory name
    doublePressTitle: 'Double Press',
    longPress: '%s was long pressed', // accessory name
    longPressTitle: 'Long Press',
    singlePress: '%s was single pressed', // accessory name
    singlePressTitle: 'Single Press',
  },

  command: {
    badSyncCommand: '%s sync command must produce valid JSON', // accessory name
    unsupportedCharacteristic: '%s trying to sync unsupported characteristic %s', // accessory name, variable name
  },

  conditions: {
    andMultipleLogs: '%s cannot have mutiple log triggers using the "ALL" operator', // accessory name
    currentResult: 'Current result is %s', // boolean
    evaluatingConditions: 'Evaluating conditions for %s', // accessory name
    notSatisfied: '%s conditions not satisfied', // accessory name
    patternAndConditions: '%s log condition found a pattern match. Checking other conditions…', // accessory name
    patternMatch: '%s log condition found a pattern match. Triggering…', // accessory name
    reachabilityUnknown: 'Cannot yet evalutate conditions because reachability for %s is unknown', // host
    satisfied: '%s conditions have been satisfied. Triggering…', // accessory name
    selfReference: '%s is not allowed to reference itself as a triggering condition', // accessory name
    statesEqual: 'Current and desired states are both %s', // state name
    statesNotEqual: 'Current state %s is not equivalent to desired state %s', // state name, state name
    statesUnrelated: 'Desired condition state %s is being compared to current state %s. Was this a typo?', // state name, state name
    stateUnknown: 'Cannot yet evalutate conditions because state for %s is unknown', // accessory id
  },

  config: {

    continue: 'Continue %s', // arrow symbol

    description: {
      autoReset: 'Returns the accessory to its default value',
      conditions: 'Set the accessory to its opposite (non-default) value when the specified conditions are met',
      disableSynchronizationLogging: 'Suppresses routine sync command and scheduling logs while preserving state changes, manual command logs, and errors',
      fadeOut: 'Reduce brightness over a fixed duration, or decrease by 1% incrementally per each time duration',
      notification: 'Receive a notification when accessory is set to its opposite (non-default) value. See wiki for help.',
      pushReset: 'When accessory returns to its default value',
      pushSensor: 'When attached sensor activates',
      pushTrigger: 'When accessory is set to its opposite (non-default) value',
    },

    enumNames: {
      accessory: 'Accessory',
      available: 'Available',
      button: 'Stateless Switch',
      carbonDioxideSensor:'Carbon Dioxide Sensor',
      carbonMonoxideSensor: 'Carbon Monoxide Sensor',
      contactSensor: 'Contact Sensor',
      dawn: 'Dawn',
      dehumidifier: 'Dehumidifier',
      dusk: 'Dusk',
      faucet: 'Faucet',
      fixed: 'Fixed',
      garageDoorOpener: 'Garage Door',
      generic: 'Generic',
      goldenHour: 'Golden Hour',
      homekit: 'HomeKit (Default)',
      humidifier: 'Humidifier',
      humidifierDehumidifier: 'Humidifier/Dehumidifier',
      humiditySensor: 'Humidity Sensor',
      incremental: 'Incremental',
      irrigation: 'Irrigation',
      leakSensor: 'Leak Sensor',
      log: 'Log Watcher',
      matter: 'Matter (Beta)',
      motionSensor: 'Motion Sensor',
      night: 'Night',
      none: 'None',
      notAvailable: 'Not Available',
      occupancySensor: 'Occupancy Sensor',
      operatorAnd: 'ALL conditions are met', // proceeded by "Trigger when…"
      operatorOr: 'ANY conditions are met', // proceeded by "Trigger when…"
      ping: 'Reachability',
      pingieNotify: 'Notify! (getnotifyapp.com)',
      priorityLowest: 'Lowest',
      priorityLow: 'Low',
      priorityNormal: 'Normal',
      priorityHigh: 'High',
      priorityHighest: 'Emergency',
      pushover: 'Pushover (pushover.net)',
      sensorMirror: 'Mirror Accessory',
      sensorTimer: 'Timer Controlled',
      shower: 'Shower',
      smokeSensor: 'Smoke Sensor',
      sunrise: 'Sunrise',
      sunset: 'Sunset',
      temperatureSensor: 'Temperature Sensor',
      timeout: 'After Delay',
      valve: 'Valve',
    },

    migrating: 'Are you upgrading from v0.9.2 or earlier?',
    migrationAlert: 'STOP',
    migrationReadme: 'READ THIS FIRST',
    migrationAcknowledge: 'By continuing, you understand that you must install %s to keep your existing accessories.', // plugin name
    migrationReconfigure: 'Otherwise, you will need to reconfigure all HomeKit scenes and automations associated with %s.', // plugin name

    title: {
      accessoryState: 'State',
      api: 'API',
      autoReset: 'Auto-Reset',
      checkInterval: 'Interval',
      commandActive: 'Active Command',
      commandHumidity: 'Humidity Changed Command',
      commandInactive: 'Inactive Command',
      commandPosition: 'Position Command',
      commandSync: 'Sync Command',
      condition: 'Condition',
      conditions: 'Trigger Conditions',
      disableSynchronizationLogging: 'Disable Synchronization Logging',
      enableHistory: 'Enable History',
      fadeOut: 'Fade Out',
      invertPosition: 'Invert Position',
      humidifierType: 'Type',
      isDimmer: 'Enable Brightness',
      latitude: 'Latitude',
      longitude: 'Longitude',
      maximumTemperature: 'Max Temperature',
      minimumTemperature: 'Min Temperature',
      notification: 'Notification',
      offset: 'Offset',
      operator: 'Trigger when…',
      pattern: 'Search String or RegEx',
      pingAvailability: 'State',
      pingHost: 'Host',
      pingieID: 'Device or Group ID',
      pingieToken: 'Token',
      protocol: 'Protocol',
      pushoverID: 'App Token (recommended)',
      pushoverToken: 'User Key',
      pushResetText: 'Reset Text',
      pushResetTitle: 'Reset Title (Optional)',
      pushSensorText: 'Sensor Text',
      pushSensorTitle: 'Sensor Title (Optional)',
      pushTriggerText: 'Trigger Text',
      pushTriggerTitle: 'Trigger Title (Optional)',
      sensorBehavior: 'Sensor Behavior',
      simulateOpenClose: 'Simulate Open/Close',
      syncSchedule: 'Sync Schedule',
      temperatureUnits: 'Temperature Units',
      time: 'Time',
      valveType: 'Valve Type',
    },

  },

  history: {
    cleanup: 'Removing history for %s', // accessory name
    cleanupFailed: 'Unable to remove history for %s. Try manually removing the file %s from your Homebridge \'persist\' directory.', // accessory name, filename
  },

  humidifier: {
    badType: '%s has invalid humidifier type %s. Must be one of: %s', // accessory name, input, list of type names
    targetHumidity: '%s humidity set to %d%', // accessory name, number
  },

  lightbulb: {
    fadeHours: '%s fading out over %s hours', // accessory name, number
    fadeMilliseconds: '%s fading out over %s milliseconds', // accessory name, number
    fadeMinutes: '%s fading out over %s minutes', // accessory name, number
    fadeSeconds: '%s fading out over %s seconds', // accessory name, number
  },

  logWatcher: {
    error: 'Log watcher encountered an error: %s', // error
    missingFile: 'Unable to find log file at path %s', // file path
  },

  notification: {
    badAPI: '%s notification has invalid api %s. Must be one of: %s', // accessory name, input, list of APIs
    badPriority: '%s notification has invalid priority %s. Must be one of: %s', // accessory name, input, list of priority values
    missingText: '%s notification must have at least one of:  %s', // accessory name, list of required fields
    pushError: '%s was unable to send push notification', // accessory name
    pushSuccess: '%s sent a push notification', // accessory name
  },

  onOff: {
    badDefault: '%s has invalid default on state %s. Must be one of: %s', // accessory name, input, list of state names
  },

  position: {
    current: '%s position is %d', // accessory name, number
  },

  reachability: {
    error: 'An error occurred when checking if %s is reachable', // host
    reachable: '%s is responsive', // host
    unreachable: '%s is unresponsive', // host
  },

  schedule: {
    cancel: 'Cancelled schedule timer for %s', // accessory name
    expired: '%s schedule timer expired while restarting. Setting to non-default state…', // accessory name
    invalidCron: '%s schedule has an invalid cron expression %s', // accessory name, cron string
    resume: '%s resuming schedule timer', // accessory name
    sunTime: '%s will trigger at %s', // accessory name, time
    timeHours: '%s will trigger in %s hours', // accessory name, number
    timeMilliseconds: '%s will trigger in %s milliseconds', // accessory name, number
    timeMinutes: '%s will trigger in %s minutes', // accessory name, number
    timeSeconds: '%s will trigger in %s seconds', // accessory name, number
  },

  sensor: {

    badBehavior: '%s has invalid sensor behavior %s. Must be one of: %s', // accessory name, input, list of type names
    badTemperatureUnits: '%s has invalid temperature units %s. Must be one of: %s', // accessory name, input, list of unit names

    carbonDioxide: {
      labelActive: 'Abnormal',
      labelInactive: 'Normal',
    },

    carbonMonoxide: {
      labelActive: 'Abnormal',
      labelInactive: 'Normal',
    },

    contact: {
      labelActive: 'Not Detected / Open',
      labelInactive: 'Detected / Closed',
    },

    doa: '%s will never be triggered as currently configured. Did you forget to enable webhooks or add a trigger schedule?',

    humidity: '%s humidity is %d%', // accessory name, number

    leak: {
      labelActive: 'Detected',
      labelInactive: 'Not Detected',
    },

    motion: {
      labelActive: 'Detected',
      labelInactive: 'Not Detected',
    },

    occupancy: {
      labelActive: 'Detected',
      labelInactive: 'Not Detected',
    },

    smoke: {
      labelActive: 'Detected',
      labelInactive: 'Not Detected',
    },

    temperatureC: '%s is %d°C', // accessory name, number
    temperatureF: '%s is %d°F', // accessory name, number
  },

  startup: {
    matterDisabled: 'Matter is currently disabled. Please enable Matter in the %s parent bridge.', // plugin name
    matterGroups: 'Groups are not yet supported for Matter accessories',
    matterUnavailable: 'Matter is not available with this version of Homebridge. Please update to Homebridge v2.0+ to use Matter with %s.', // plugin name
    newHomeKitAccessory: 'Adding new HomeKit accessory:',
    newMatterAccessory: 'Adding new Matter accessory:',
    removeHomeKitAccessory: 'Removing HomeKit accessory:',
    removeMatterAccessory: 'Removing Matter accessory:',
    restoringHomeKitAccessory: 'Restoring HomeKit accessory:',
    restoringMatterAccessory: 'Restoring Matter accessory:',
    unsupportedProtocol: 'Unsupported protocol %s. Must be one of: %s', // protocol, list of protocols
  },

  syncSchedule: {
    badType: '%s has invalid sync schedule type %s. Must be one of: %s', // accessory name, input, list of type names
    badUnits: '%s sync schedule has invalid time units %s. Must be one of: %s', // accessory name, input, list of unit names
    cancel: 'Cancelled sync schedule timer for %s', // accessory name
    cron: '%s starting sync schedule cronjob', // accessory name
    expired: '%s sync schedule timer expired while restarting. Synchronizing now…', // accessory name
    invalidCron: '%s sync schedule has an invalid cron expression %s', // accessory name, cron string
    resume: '%s resuming sync schedule timer', // accessory name
    sunTime: '%s will synchronize at %s', // accessory name, time
    timeHours: '%s will synchronize in %s hours', // accessory name, number
    timeMilliseconds: '%s will synchronize in %s milliseconds', // accessory name, number
    timeMinutes: '%s will synchronize in %s minutes', // accessory name, number
    timeSeconds: '%s will synchronize in %s seconds', // accessory name, number
  },

  thermostat: {
    autoFuture: 'Setting %s to Auto…', // accessory name
    badValidStates: '%s has invalid value in %s. Must be one of: %s', // accessory name, variable name, list of state names
    badValidStatesType: '%s expects an array for %s', // accessory name, variable name
    coolFuture: 'Setting %s to Cool…', // accessory name
    heatFuture: 'Setting %s to Heat…', // accessory name
    offFuture: 'Setting %s to Off…', // accessory name
    targetC: '%s set to %d°C', // accessory name, number
    targetF: '%s set to %d°F', // accessory name, number
  },

  valve: {
    badType: '%s has invalid valve type %s. Must be one of: %s', // accessory name, input, list of type names
    maxDuration: '%s auto-reset delay cannot be more than 1 hour', // accessory name
    minDuration: '%s auto-reset delay cannot be less than 1 second', // accessory name
  },

  webhook: {
    badHostname: 'Host name for the webhook server must be a string, but was %s. Falling back to default.', // type
    badPort: 'Port for the webhook server must be a number. Falling back to default %d', // number
    badSSL: 'Failed to load SSL credentials. Falling back to http…',
    badSSLParameter: 'SSL parameter %s should be %s, but was %s', // parameter name, type, type
    command: 'Command',
    example: 'Example',
    link: 'Link',
    missingCharacteristic: 'Request is missing a get or set command, e.g. `set=Brightness`',
    missingId: 'Request is missing id',
    missingValue: '`set` requests require a `value`',
    register: '%s adding webhook with id %s and command %s', // accessory name, id, command
    startedOnHost: 'Webhook server listening on %s port %s', // host, port number
    title: 'Available Webhooks',
    validRange: 'The %s characteristic expects a number value between %s and %s', // command name, number, number
    validValues: 'Valid values for the %s characteristic command are:', // command name
    values: 'Values',
  },
};

export default de;