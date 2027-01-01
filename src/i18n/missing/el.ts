const el = {

  config: {

    description: {
      disableSynchronizationLogging: 'Suppresses routine sync command and scheduling logs while preserving state changes, manual command logs, and errors',
      pushSensor: 'When attached sensor activates',
    },

    enumNames: {
      carbonDioxideSensor:'Carbon Dioxide Sensor',
      carbonMonoxideSensor: 'Carbon Monoxide Sensor',
      contactSensor: 'Contact Sensor',
      leakSensor: 'Leak Sensor',
      motionSensor: 'Motion Sensor',
      occupancySensor: 'Occupancy Sensor',
      priorityLowest: 'Lowest',
      priorityLow: 'Low',
      priorityNormal: 'Normal',
      priorityHigh: 'High',
      priorityHighest: 'Emergency',
      smokeSensor: 'Smoke Sensor',
    },

    title: {
      commandActive: 'Active Command',
      commandInactive: 'Inactive Command',
      commandPosition: 'Position Command',
      disableSynchronizationLogging: 'Disable Synchronization Logging',
      invertPosition: 'Invert Position',
      pushoverID: 'App Token (recommended)',
      pushSensorText: 'Sensor Text',
      pushSensorTitle: 'Sensor Title (Optional)',
    },

  },

  notification: {
    badPriority: '%s notification has invalid priority %s. Must be one of: %s', // accessory name, input, list of priority values
  },

  position: {
    current: '%s position is %d', // accessory name, number
  },

  sensor: {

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

  },

  webhook: {
    badHostname: 'Host name for the webhook server must be a string, but was %s. Falling back to default.', // type
    startedOnHost: 'Webhook server listening on %s port %s', // host, port number
  },
};

export default el;