import config from "../config";
import * as crypto from 'crypto';
import { Request, Response } from 'express';
import { User } from '../models';
import logger from '../utils/logger';

export class AuthenticationService {
    private ALGORITHM = 'aes-256-cbc';

    /**
     * Retrieve the encryption key from config and convert fo Buffer type.
     */
    private getKey(): Buffer {
        return Buffer.from(config.cookies.cbscom.key);
    }

    /**
     * Creates an Initialization vector (IV). Similar to salt so data is not encrypted in the same way.
     * It adds extra randomness for security.
     */
    private createIv(): Buffer {
        return crypto.randomBytes(16); // 128 bits for CBC mode
    }

    /**
     * Encrypts a plaintext string using AES-256-CBC.
     *
     * @param plaintext The string to encrypt.
     * @param encryptionKey The encryption key (Buffer).
     * @param initializationVector The initialization vector (Buffer).
     * @returns The encrypted ciphertext in hexadecimal format.
     */
    private encrypt(text: string): string {
        const iv: Buffer = this.createIv();
        const cipher = crypto.createCipheriv(this.ALGORITHM, this.getKey(), iv);

        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        encrypted += iv.toString('hex');

        return encrypted;
    }

    /**
     * Decrypts a ciphertext string using AES-256-CBC.
     *
     * @param ciphertext The string to decrypt (hexadecimal).
     * @param decryptionKey The decryption key (Buffer).
     * @param initializationVector The initialization vector (Buffer).
     * @returns The decrypted plaintext string.
     */
    private decrypt(text: string): string {
        const ivText = text.substring(32);
        const cipherText = text.substring(0, 32);

        const decipher = crypto.createDecipheriv(this.ALGORITHM, this.getKey(), Buffer.from(ivText, 'hex'));
        let decrypted = decipher.update(cipherText, 'hex', 'utf8');
        decrypted += decipher.final('utf8');

        return decrypted;
    }

    /**
     * Set the CBS_COM cookie using the UREG user ID.
     *
     * @param user
     * @param res
     */
    public setCbsComCookie(user: User, res: Response): void {
        try {
            // Convert userId to a string to prevent runtime error from encrypting it as a reference.
            const encryptedId = this.encrypt(String(user.userId));

            res.cookie('CBS_COM', encryptedId, {
                maxAge: 900000, // currently 15 minutes
                httpOnly: true,
                secure: true
            });
        } catch (err: any) {
            logger.debug('Failed to write the CBS_COM cookie. Tip: Try to check the encryption key (CBSCOM_COOKIE_KEY). ' + err.toString())
            throw err;
        }
    }

    /**
     * Get the UREG user ID by decrypting from CBS_COM cookie.
     *
     * @param user
     * @param res
     */
    public getUserIdFromCbsComCookie(req: Request): string {
        let userId = '';

        try {
            userId = this.decrypt(req.cookies.CBS_COM);
        } catch (err: any) {
            logger.debug('Failed to retrieve the CBS_COM cookie. Tip: Check the key used for decryption (CBSCOM_COOKIE_KEY). ' + err.toString());
            throw err;
        }

        return userId;
    }

    /**
     * Clear the CBS_COM cookie.
     *
     * @param res
     */
    public deleteCbsComCookie(res: Response): void {
        res.clearCookie('CBS_COM');
    }
}
