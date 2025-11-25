
import {AttackWaveSettings, BlockSettings, BlockStyle, LevelSettings, Role, RoleSettings, RoleType} from '../model';

// 方块数值配置（掉落速度 / 难度 / 特殊方块频率）
const blockSettings: BlockSettings = {
	style: BlockStyle.Classic, // 方块样式 0=>经典 1=>变体
	initialSpeed: 1, // 下落速度 lines/s（1秒下落行数）浮点数如：2表示1秒下落2行
	speedCap: 1, // 速度上限 lines/s（1秒下落行数）
	speedRamp: 0, // 速度提升速率 每秒提升多少 lines/s（1秒下落行数）
	// 史莱姆方块随机出现概率系数 0=>1 // 0无史莱姆方块,0.2表示20%乘以上阵数（最大3）= 60%的方块是史莱姆方块，但一个方块最多出现一个史莱姆
	// 例如：上阵1个史莱姆时20%概率出现史莱姆方块，上阵2个史莱姆时40%概率出现史莱姆方块，上阵3个史莱姆时60%概率出现史莱姆方块
	// 结果超过1则表示100%出现一个史莱姆在方块上，上限为1，最小值使用`slimeBlockRandomRatioMin`配置
	slimeBlockRandomRatioFactor: 0.111,
	slimeBlockRandomRatioMin: 0.3, // 史莱姆方块随机出现概率最小值 0=>1 // 用于保证即使上阵数为1时也有一定概率出现史莱姆方块
	// 难度相关配置
	initialDifficulty: 0, // 初始难度 -1=>1 // -1 最简单 0 正常 1 最难，越高难度越高特殊方块出现概率越大
	difficultyCap: 1, // 难度上限 -1=>1 // -1 最简单 0 正常 1 最难
	difficultyRamp: 0, // 难度提升速率 每秒提升多少难度 // 0为不提升,可以是负数降低难度
	initialGarbageLines: 4, // 初始垃圾行数 // 0 无垃圾行
	initialGarbageBlocksRatio: 0.5, // 初始垃圾块比例 0=>1 // 0 无垃圾块 1 全是垃圾块
	initialGarbageBlocksSlimeRatio: 0.2, // 初始垃圾块史莱姆块比例 0=>1 // 0 无史莱姆块 1 全是史莱姆块
}

// 角色/单位配置范围, 用于随机生成Role对象
const roleSettings0: RoleSettings = {
	type: [RoleType.enemy01], // 角色类型 可选类型列表，从中随机选择，如：['slime01', 'enemy01']
	hp: [3,4], // 生命值区间 [min, max]，初始值会在该区间随机
	atk: [1], // 攻击力区间 [min, max]，初始值会在该区间随机
	defense: [0.1,0.2], // 防御力区间 units/defenseWindow [min, max],每个时间窗口内最多抵消这么多伤害，0为无防御
	defenseWindow: [1], // 防御生效时间窗口秒, 每次受到攻击后多长时间内防御有效，超过该时间后防御重置，（建议取整1秒）
	attackSpeed: [1,1.2], // 攻击速度倍数默认1.0 [min, max], 初始值会在该区间随机
	attackInterval: [0.2,0.4], // 攻击间隔秒 [min, max],初始值会在该区间随机，建议0.3左右
	hitStagger: [0.2,0.3], // 硬直时间 秒 [min, max]，初始值会在该区间随机，建议0.25秒左右，霸体单位不受影响
	hitStaggerMax: [0.5,0.8], // 最大硬直时间 秒 [min, max]，防止被连续打断后一直处于硬直状态无法反击,一般设置为硬直时间的2倍左右
	// 每次攻击敌方时敌方对自己增加的仇恨值区间 [min, max],建议10左右,
	// 角色会实时选择最高仇恨值的敌人作为攻击目标，这个值越大单位越容易被选为攻击目标（吸引仇恨值）
	hateAdd: [8,12],
	hateDecay: [1], // 每秒对敌方衰减的仇恨值区间 [min, max],建议1左右（实际测试调整）
	moveSpeed: [70,110], // 移动速度 units/s [min, max],以当前地图为基准,建议70-110之间（实际测试调整）
	rewardCoin: [], // 击败后奖励金币数量区间[min, max]
	scale: 1, // 角色缩放比例, 默认1为原始大小，Boss类角色可以适当放大
	weight: 1, // 该角色配置在本波次中出现的权重值，权重越大越容易出现，建议使用整数如：1,2,5,10
};

// 敌人/我方攻击波次配置
const attackWaveSettings0: AttackWaveSettings = {
	roles: [roleSettings0], // 角色类型
	boss: [], // 最终Boss角色类型，生成霸体单位
	startInterval: 15, // 上一波次生成完多少秒后生成本波次，0表示上一批敌人全部被击败后再生成本波次
	spawnInterval: 5, // 生成间隔 秒 每隔多少秒生成一个单位, 0表示同时生成
	triggerAtHpPercent: 0, // 塔受到伤害到达多少百分比时触发本波次生成 // 0=>1, 0表示不根据血量触发0.5表示血量到50%时触发
	count: 8, // 波次敌人数量
};

// 敌人/我方攻击波次配置
const attackWaveSettings1: AttackWaveSettings = {
	roles: [roleSettings0], // 角色类型
	boss: [], // 最终Boss角色类型，生成霸体单位
	startInterval: 0, // 上一波次生成完多少秒后生成本波次，0表示上一批敌人全部被击败后再生成本波次
	spawnInterval: 5, // 生成间隔 秒 每隔多少秒生成一个单位, 0表示同时生成
	triggerAtHpPercent: 0, // 塔受到伤害到达多少百分比时触发本波次生成 // 0=>1, 0表示不根据血量触发0.5表示血量到50%时触发
	count: 8, // 波次敌人数量
};

const base: Role = {
	type: RoleType.tower0,
	hp: 500,
	atk: 0,
	defense: 0,
	defenseWindow: 1.0,
	attackSpeed: 1.0,
	attackInterval: 0.3,
	hitStagger: 0.25,
	hitStaggerMax: 0.8,
	hateAdd: 10,
	hateDecay: 1,
	moveSpeed: 0,
	rewardCoin: 1,
	superArmor: true,
};

export const levelSettings: LevelSettings = {
	name: "关卡名称", // 关卡名称
	description: "关卡描述", // 关卡描述
	block: blockSettings, // 方块数值配置
	enemyBase: base, // 敌方塔属性
	enemiesAttacks: [attackWaveSettings0,attackWaveSettings1,attackWaveSettings1], // 敌人攻击波次配置列表
	allyBase: base, // 我方塔属性
	allyAttacks: [attackWaveSettings0], // 我方攻击波次配置列表
	// 系统为本关卡生成的所有单位设置的攻击走手时间抖动范围±jitter秒，
	// 模拟真实战斗中攻击时间的随机性，避免所有单位每次使用设定的固定攻击间隔，
	// 建议0.06秒左右，表示每次攻击在`role.attackInterval`参数-0.06秒到+0.06秒之间浮动
	attackJitter: 0.06,
	// 系统为本关卡生成的所有单位设置的伤害抖动范围±jitter百分比值，
	// 模拟真实战斗中伤害的随机性，避免所有单位每次打出设定的固定伤害，
	// 建议0.1左右，0.1表示每次攻击打出的伤害在90%~110%之间浮动
	damageJitter: 0.1,
	rewards: [], // 关卡奖励 ID 列表
};

export default levelSettings;