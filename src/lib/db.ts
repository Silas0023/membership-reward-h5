import mysql from 'mysql2/promise';

const dbConfig = {
  host: '35.215.172.13',
  port: 3306,
  database: 'openai',
  user: 'root',
  password: 'ew*,t4X335UM',
  timezone: '+08:00',
  charset: 'utf8mb4'
};

export async function createConnection() {
  try {
    const connection = await mysql.createConnection(dbConfig);
    return connection;
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

export async function getUserByPwd(userPwd: string) {
  const connection = await createConnection();
  try {
    const query = 'SELECT user_name, device_id, register_date, accumulated_income FROM guest_login WHERE user_pwd = ?';
    const [rows] = await connection.execute(query, [userPwd]);
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } finally {
    await connection.end();
  }
}

export async function checkRewardClaimed(phoneNumber: string) {
  const connection = await createConnection();
  try {
    // 直接在查询中指定数据库和表名
    const query = 'SELECT * FROM vpn_services.reward_claim_records WHERE phone_number = ?';
    const [rows] = await connection.execute(query, [phoneNumber]);
    return Array.isArray(rows) && rows.length > 0;
  } catch (error: any) {
    // 如果表不存在，返回false（用户未领取）
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.log('Table reward_claim_records does not exist yet');
      return false;
    }
    throw error;
  } finally {
    await connection.end();
  }
}

export async function saveRewardClaim(
  phoneNumber: string,
  userPwd: string,
  deviceId: string,
  claimIp?: string
) {
  const connection = await createConnection();
  try {
    // 直接在查询中指定数据库和表名
    const query = `
      INSERT INTO vpn_services.reward_claim_records
      (phone_number, user_pwd, device_id, reward_days, claim_ip, status)
      VALUES (?, ?, ?, 7, ?, 1)
    `;
    const [result] = await connection.execute(query, [phoneNumber, userPwd, deviceId, claimIp || null]);
    return result;
  } catch (error: any) {
    // 如果表不存在，记录错误但继续
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.error('Table reward_claim_records does not exist. Please create it first.');
    }
    throw error;
  } finally {
    await connection.end();
  }
}