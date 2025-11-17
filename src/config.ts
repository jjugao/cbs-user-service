import { config as loadDotEnv } from 'dotenv';

loadDotEnv();

export const config = {
    env: process.env.NODE_ENV || 'local',
    app: {
        port: Number(process.env.PORT || 3000),
    },
    ureg: {
        auth_key: process.env.UREG_API_AUTH_KEY,
        base_url: process.env.UREG_API_BASE_URL,
        mpid: {
            app: String(process.env.UREG_APP_MPID),
            web: String(process.env.UREG_WEB_MPID)
        }
    },
    cookies: {
        cbscom: {
            key: String(process.env.CBSCOM_COOKIE_KEY),
        }
    }
}

export default config;
