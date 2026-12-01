

export function validName(name)
{
     if (!name || typeof name !== "string")
        return false;
    return name.trim().split(/\s+/).length>1
}

export function validPhone(phone)
{
    if(phone.length!==10 || phone[0]!=='0' || phone[1]!=='5')
        return false
    for (let i = 2; i < phone.length; i++) {
        if(phone[i]<'0' || phone[i]>'9')
            return false
    }
    return true
}

export function validCode(code)
{
    if(code.length!==7)
        return false
    for (let i = 0; i < code.length; i++) {
        if(code[i]<'0' || code[i]>'9')
            return false
    }
    return true
}

export function validExpiry(expiry) {
    if (typeof expiry !== "string") return false;
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        return false;
    }

    const [month, year] = expiry.split("/");

    const expiryMonth = Number(month);
    const expiryYear = 2000 + Number(year);

    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    return (
        expiryYear > currentYear ||
        (expiryYear === currentYear && expiryMonth >= currentMonth)
    );
}

export function validCard(cardNumber) {
    return typeof cardNumber === "string" && /^\d{4}( \d{4}){3}$/.test(cardNumber);
}
