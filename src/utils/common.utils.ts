import { createHash } from 'crypto';
import { DeviceId } from '../types/enums';

/**
 * Utility class for common functions.
 */
export class CommonUtils {
    /**
     * Check if the value is one of the properties (not 'key') in DeviceId enum.
     *
     * @param value
     *
     * @return Boolean
     */
    static isValidDeviceId(value: string): value is DeviceId {
        return Object.values(DeviceId).includes(value as DeviceId);
    }

    /**
     * Return hash of a string using SHA-256
     *
     * @param data
     */
    static hashSHA256(data: string): string {
        return createHash('sha256')
            .update(data)
            .digest('hex'); // Converts the hash to a hexadecimal string
    }

    /**
     * Hide parts of the email address for privacy or security.
     *
     * @param email
     */
    static maskEmail(email: string): string {
        if (!email || !email.includes('@')) {
            return email; // Return as is if not a valid email format
        }

        const [username, domain] = email.split('@');
        const [domainName, tld] = domain.split('.');

        let maskedUsername = '';
        if (username.length > 3) {
            maskedUsername = username.substring(0, 1) + this.generateAsteriskString(username.length - 2) + username.substring(username.length - 1);
        } else {
            maskedUsername = '***'; // Mask entirely if username is very short
        }

        return `${maskedUsername}@${domainName}.${tld}`;
    }

    /**
     * Generates a string of asterisk with a given length.
     *
     * @param length
     */
    static generateAsteriskString(length:number): string {
        if (length < 0) {
            return ""; // Handle negative length by returning an empty string
        }

        return "*".repeat(length);
    }


    /**
     * Convenience function to get enum key by value.
     *
     * @param myEnum
     * @param enumValue
     */
    static getEnumKeyByEnumValue(myEnum: any, enumValue: number | string): string {
        let keys = Object.keys(myEnum).filter((x) => myEnum[x] == enumValue);
        return keys.length > 0 ? keys[0] : '';
    }


    /**
     * Get Age Group by given date of birth (birthDate).
     * Based on AgeGroup enum of cbs-api:
     * https://github.com/cbsdigital-tve/cbs-api/blob/3502a8c4a2d93223cf00430c82d781ae0aaa51a3/src/main/java/com/cbs/api/data/authentication/model/AgeGroup.java#L8-L16
     **/
    static getAgeGroup(birthDate: string): number {
        const age = this.getAge(birthDate);

        if (age < 18) {
            return 1;
        } else if (age < 21) {
            return 8;
        } else if (age < 25) {
            return 2;
        } else if (age < 35) {
            return 3;
        } else if (age < 58) {
            return 4;
        } else if (age < 55) {
            return 5;
        } else if (age < 65) {
            return 6;
        } else if (age < 200) {
            return 7;
        } else {
            return -1;
        }
    }

    /**
     * Calculates number of years from today since a given date of birth (birthDate).
     *
     * @param birthDate Date of birth (example, 01-01-2001)
     */
    static getAge(birthDate: string): number {
        const today = new Date();
        const dob = new Date(birthDate);
        let age = today.getFullYear() - dob.getFullYear();
        const monthDifference = today.getMonth() - dob.getMonth();

        // Adjust age if the birth month or day has not yet occurred this year
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        return age;
    }

    /**
     * Convenience function that returns a new array after removing an array of items from it.
     *
     * @param mainArray main array that contains all the items.
     * @param toRemove  array of strings to remove from the main array.
     */
    static removeItemsFromArray(mainArray: string[], toRemove: string[]): string[] {
        return mainArray.filter((item) => !toRemove.includes(item));
    }
}
