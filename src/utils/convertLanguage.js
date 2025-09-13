// src/utils/convertLanguage.js

export const convertLanguage = (code) => {
    const languageMap = {
        en: '영어',
        fr: '프랑스어',
        ja: '일본어',
        ko: '한국어',
        zh: '중국어',
        es: '스페인어',
        de: '독일어',
        it: '이탈리아어',
        ru: '러시아어',
        pt: '포르투갈어',
        hi: '힌디어',
        ar: '아랍어',
        tr: '터키어',
        nl: '네덜란드어',
        sv: '스웨덴어',
        no: '노르웨이어',
        pl: '폴란드어',
        th: '태국어',
        vi: '베트남어',
    };

    return languageMap[code] || '기타';
};