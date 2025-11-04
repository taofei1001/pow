const { calculateHash, mine } = require('./pow.js');
const crypto = require('crypto');

function generateKeyPair() {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    });
    
    return { publicKey, privateKey };
}

function signData(data, privateKey) {
    const sign = crypto.createSign('SHA256');
    sign.update(data);
    sign.end();
    return sign.sign(privateKey, 'base64');
}

function verifySignature(data, signature, publicKey) {
    const verify = crypto.createVerify('SHA256');
    verify.update(data);
    verify.end();
    return verify.verify(publicKey, signature, 'base64');
}

try {

    // 生成RSA公私钥对
    const { publicKey, privateKey } = generateKeyPair();
    
    // 找到符合4个0开头的哈希值
    const prefix = 'Felix';
    const powResult = mine(prefix, 4);
    console.log(`powResult:${JSON.stringify(powResult)}`);
    
    // 使用私钥进行签名
    const signature = signData(powResult.data, privateKey);
    console.log(`签名:${signature}`);
    
    // 使用公钥验证签名
    const isValid = verifySignature(powResult.data, signature, publicKey);
    console.log(`公钥验证结果：${isValid}`);

} catch (error) {
    console.error(error.message);
}