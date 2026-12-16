const ru = {

  config: {

    description: {
      webhookHost: 'Address to bind the webhook server to, for example 127.0.0.1 or a LAN IP. Omit to listen on all interfaces.',
    },

    enumNames: {
      carbonDioxideSensor:'Carbon Dioxide Sensor',
      carbonMonoxideSensor: 'Carbon Monoxide Sensor',
      contactSensor: 'Contact Sensor',
      leakSensor: 'Leak Sensor',
      motionSensor: 'Motion Sensor',
      occupancySensor: 'Occupancy Sensor',
      smokeSensor: 'Smoke Sensor',
    },

    title: {
      commandActive: 'Active Command',
      commandInactive: 'Inactive Command',
      webhookHost: 'Webhook Host',
    },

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
    badHost: 'Host for the webhook server must be a string, but was %s. Ignoring', // type
    startedOnHost: 'Webhook server listening on %s port %s', // host, port number
  },
};

export default ru;