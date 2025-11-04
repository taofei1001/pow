// 昵称：Felix

const crypto = require('crypto');

function calculateHash(data) {
    return crypto.createHash('sha256').update(data).digest('hex');
}

function mine(prefix, difficulty) {
    let nonce = 0;
    const targetPrefix = '0'.repeat(difficulty);
    const startTime = Date.now();
    
    while (true) {
        const data = `${prefix}${nonce}`;
        const hash = calculateHash(data);
        
        if (hash.startsWith(targetPrefix)) {
            const endTime = Date.now();
            const timeTaken = (endTime - startTime) / 1000;
            
            return {
                nonce,
                hash,
                timeTaken,
                data
            };
        }
        nonce++;
    }
}


// 导出函数供其他文件使用
module.exports = {
    calculateHash,
    mine
};

// 仅在直接运行此文件时执行以下代码
if (require.main === module) {
    try {
        const prefix = 'Felix';    
        // 挖掘4个0开头的哈希值
        const result4 = mine(prefix, 4);
        console.log(`Nonce: ${JSON.stringify(result4)}`);

        // 挖掘5个0开头的哈希值
        const result5 = mine(prefix, 5);
        console.log(`Nonce: ${JSON.stringify(result5)}`);
        
    } catch (error) {
        console.error( error.message);
    }
}