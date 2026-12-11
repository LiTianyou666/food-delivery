export function isEmail(email) {
    const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return reg.test(email);
}

export function isPasswordValid(pwd) {
    return typeof pwd === 'string' && pwd.length >= 6;
}

export function isNameValid(str) {
    return str && str.trim().length >= 2;
}

export function isPhone(phone) {
    const reg = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    return reg.test(phone.trim());
}

export function isGender(val) {
    const v = val.trim();
    return v !== '';
}

export function isBirthDate(val) {
    const reg = /^\d{2}\.\d{2}\.\d{4}$/;
    return reg.test(val.trim());
}

export function isAddress(val) {
    return val && val.trim().length >= 2;
}

export function isFutureDate(value) {
    const date = new Date(value);
    return !Number.isNaN(date.getTime()) && date.getTime() > Date.now();
}
