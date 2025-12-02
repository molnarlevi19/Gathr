import config from './config/config';
import app from './app';

app.listen(config.serverPort, () => {
    console.log(`Server running on port ${config.serverPort}`);
});
