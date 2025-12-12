import CryptoJS from "crypto-js"
import { useMemo } from "react"
import { useHistory, useParams } from "react-router-dom"

/**
 * this flag is used to check if params is encrypred or not
 * @type {string}
 */
export const SPECIAL_FLAG_CHAR = "$"

export const cryptoVar = () => {
    const key = "6Le0DgMTAAAANokdEEial"
    return {
        key,
        appKeyHex: CryptoJS.enc.Hex.parse(CryptoJS.enc.Utf8.parse(key)),
        cipherOptions: { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 },
    }
}

/** @type {(value: string) => string} */
export const encrypt = (value) => {
    const { appKeyHex, cipherOptions } = cryptoVar()
    if (typeof value === "number") value = value.toString()
    if (!value) return ""

    const valueBytes = CryptoJS.enc.Utf8.parse(value)
    const ciphertext = CryptoJS.AES.encrypt(
        valueBytes,
        appKeyHex,
        cipherOptions
    ).toString()

    return window.encodeURIComponent(`${SPECIAL_FLAG_CHAR}${ciphertext}`)
}

/** @type {(value: string, allowUncryptedParam: boolean) => string} */
export const decrypt = (value, allowUncryptedParam = false) => {
    const { appKeyHex, cipherOptions } = cryptoVar()
    if (typeof value !== "string") return ""

    const decodedParam = window.decodeURIComponent(value)

    const cipherText =
        SPECIAL_FLAG_CHAR !== ""
            ? decodedParam.split(SPECIAL_FLAG_CHAR)?.[1]
            : decodedParam
    const decryptedText = CryptoJS.AES.decrypt(
        cipherText,
        appKeyHex,
        cipherOptions
    )

    return CryptoJS.enc.Utf8.stringify(decryptedText)
}

export function paramsEncrypt(path) {
    const [_path, searchParams = null] = path.split("?")
    const pathResult = _path
        .split("/")
        .map((item) => {
            const [, params = null] = item.split(":")
            return params ? encrypt(params) : item
        })
        .join("/")
    return searchParams ? `${pathResult}?${searchParams}` : pathResult
}

export function useParamsDecrypt(allowUncryptedParam = false) {
    const params = useParams()
    const paramsJson = useMemo(() => JSON.stringify(params), [params])

    const result = useMemo(() => {
        try {
            return Object.entries(params).reduce((result, [key, value]) => {
                const decryptedValue = decrypt(value, allowUncryptedParam)
                return {
                    ...result,
                    [key]: decryptedValue
                        ? window.decodeURIComponent(decryptedValue)
                        : decryptedValue,
                }
            }, {})
        } catch (e) {
            console.error(e)
            return e
        }
    }, [paramsJson])

    return result
}

export function testCrypto(value) {
    const { appKeyHex, cipherOptions, key } = cryptoVar()
    const encrypted = CryptoJS.AES.encrypt(
        CryptoJS.enc.Utf8.parse(value),
        appKeyHex,
        cipherOptions
    )
    const encrypted_hex = encrypted.ciphertext.toString(CryptoJS.enc.Hex)

    const decrypted = CryptoJS.AES.decrypt(
        { ciphertext: CryptoJS.enc.Hex.parse(encrypted_hex) },
        appKeyHex,
        cipherOptions
    ).toString(CryptoJS.enc.Utf8)
    console.log({
        value: value,
        encrypted: encrypted,
        encrypted_hex: encrypted_hex,
        decrypted: decrypted,
    })
}
