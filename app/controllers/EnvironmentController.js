// ./app/Controllers/EnvironmentController.js

const getAmbiente = (req, res) => {
  const isDocker = process.env.IS_DOCKER === 'true';

  const environment = isDocker ? 'docker' : 'local';

  const response = {
    environment,
    database: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 6789,
    },
    web: {
      host: process.env.WEB_HOST || 'localhost',
      port: parseInt(process.env.WEB_PORT) || 3000,
    },
  };

  return res.status(200).json(response);
};

module.exports = { getAmbiente };