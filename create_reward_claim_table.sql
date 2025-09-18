-- 创建好评领取记录表
CREATE TABLE IF NOT EXISTS `vpn_services`.`reward_claim_records` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `phone_number` VARCHAR(20) NOT NULL COMMENT '用户手机号',
  `user_pwd` VARCHAR(100) DEFAULT NULL COMMENT '用户密码参数',
  `device_id` VARCHAR(255) DEFAULT NULL COMMENT '设备ID',
  `reward_days` INT(11) DEFAULT 7 COMMENT '奖励天数',
  `claim_time` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '领取时间',
  `claim_ip` VARCHAR(45) DEFAULT NULL COMMENT '领取时的IP地址',
  `status` TINYINT(1) DEFAULT 1 COMMENT '状态: 1-成功, 0-失败',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_phone_number` (`phone_number`),
  INDEX `idx_claim_time` (`claim_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='好评领取记录表';

-- 查询示例
-- SELECT * FROM reward_claim_records WHERE phone_number = '18525721413';