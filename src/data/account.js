// 无后端环境下的演示账号（写死在前端）
export const mockAccount = {
  studentId: '1',
  password: '1',
  name: '小明',
  major: '计算机科学与技术',
  grade: '大三',
  expectedCareer: '前端工程师',
  // 已修课程（对应 courses.js 中的课程名）
  completedCourses: [
    '程序设计基础（C 语言）',
    '高等数学（一）',
    '线性代数',
    '数据结构与算法',
    '数据库原理',
    '计算机组成原理',
  ],
}
