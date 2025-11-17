export class DeviceActivationService {
    readonly DEFAULT_ACTIVATION_CODE_LENGTH: number = 5;
    readonly DEFAULT_DEVICE_TOKEN_LENGTH: number = 18;

    /**
     * Generates an alphanumeric activation code.
     *
     * @returns string
     */
    public generateActivationCode(moreReadable: boolean): string {
        return this.randomCode(this.DEFAULT_ACTIVATION_CODE_LENGTH, moreReadable).toLowerCase();
    }

    /**
     * Generates a device token.
     *
     * @returns string
     */
    public generateDeviceToken(): string {
        return this.randomCode(this.DEFAULT_DEVICE_TOKEN_LENGTH, false);
    }

    /**
     * Generates random code
     * Based on https://github.com/cbsdigital-tve/cbs-api/blob/migrationtest/src/main/java/com/cbs/api/service/authentication/UserDeviceService.java#L316-L330
     *
     * @returns string
     */
    private randomCode(numOfChars: number, moreReadable: boolean): string {
        let alphabetNum:string = moreReadable
            ? "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
            : "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        const n: number = alphabetNum.length;

        let s: string = "";

        for (let i: number = 0; i < numOfChars; i++) {
            let nextInt = Math.floor((Math.random() * n));
            s += alphabetNum.charAt(nextInt);
        }

        return s;
    }

}
