export const LanguageOptions = () => {
    const listLang = {
        en: "English",
        id: "Indonesia",
    }
    const langCode = Object.entries(listLang).map((id) => id)

    return {
        listLang,
        langCode,
    }
}
