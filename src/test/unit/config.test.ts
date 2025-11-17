import { config } from "../../config";

describe('Confirm config set.', () => {
    test('config values should be defined', () => {
        expect(config.app).toBeDefined();
        expect(config.ureg).toBeDefined();
        expect(config.cookies.cbscom.key).toBeDefined();
    });
});
