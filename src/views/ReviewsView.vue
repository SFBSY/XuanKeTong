<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { courses } from '../data/courses.js'

const route = useRoute()

const reviews = [
  { id: 1, courseId: 2, author: '代码小王子', rating: 5, term: '2025 秋季', time: '2025-12-18', content: '王老师讲得特别透彻，堆栈、树、图都有清晰的动画演示。期末会划重点，认真学高分不难。', tags: ['讲得透彻', '给分友好'], likes: 132 },
  { id: 2, courseId: 2, author: '熬夜肝作业', rating: 4, term: '2025 秋季', time: '2025-12-10', content: '内容硬核，作业量偏大但都是干货。建议提前看网课预习，不然容易跟不上。', tags: ['作业多', '干货多'], likes: 87 },
  { id: 3, courseId: 2, author: '佛系选课人', rating: 5, term: '2025 春季', time: '2025-06-22', content: '考试比较常规，平时实验认真做基本稳过。老师答疑很耐心，不嫌问题多。', tags: ['答疑耐心'], likes: 56 },
  { id: 4, courseId: 1, author: '小白逆袭', rating: 5, term: '2025 秋季', time: '2025-12-25', content: '零基础也能跟上，老师手把手教，期末做个爬虫小项目很有成就感。', tags: ['零基础友好', '给分高'], likes: 210 },
  { id: 5, courseId: 1, author: '转码路上', rating: 4, term: '2025 秋季', time: '2025-12-02', content: '内容偏基础，想进阶的要自己加餐。但作为入门课非常值，强烈推荐给想学编程的同学。', tags: ['入门友好'], likes: 95 },
  { id: 64, courseId: 1, author: '编程启蒙', rating: 5, term: '2025 秋季', time: '2025-12-26', content: '零基础学 Python 的最佳选择，李老师从变量、循环一路讲到函数，节奏特别照顾新手。期末爬虫项目很有意思，能做出自己的小工具，特别有成就感。', tags: ['零基础友好', '有成就感'], likes: 156 },
  { id: 65, courseId: 1, author: '数据人', rating: 5, term: '2025 秋季', time: '2025-12-08', content: '虽然是通识课，但 pandas、matplotlib 都会教，做数据分析入门完全够用。老师还会推荐不少优质学习资源，超值。', tags: ['实用', '干货'], likes: 98 },
  { id: 66, courseId: 1, author: '给分观察员', rating: 5, term: '2025 春季', time: '2025-06-25', content: '给分是真厚道，实验报告认真写、期末项目正常做基本 90+。想刷绩点的同学千万别错过。', tags: ['给分高', '绩点友好'], likes: 143 },
  { id: 67, courseId: 1, author: '摸鱼大户', rating: 4, term: '2025 春季', time: '2025-06-20', content: '作业不多，一周一个小练习，认真做半小时就搞定。内容偏基础，想深入的话还是得自己再多学点。', tags: ['作业少', '轻松'], likes: 67 },
  { id: 68, courseId: 1, author: '小白鼠', rating: 5, term: '2025 秋季', time: '2025-12-21', content: '第一次接触编程就选的这门课，老师讲得很细，不懂的提问都会耐心回答。期末能自己写出个爬虫，太开心了。', tags: ['答疑耐心', '入门友好'], likes: 88 },
  { id: 69, courseId: 1, author: '复试党', rating: 4, term: '2025 秋季', time: '2025-11-29', content: '为考研复试补的 Python，基础语法覆盖挺全，就是进阶内容少了点，需要自己额外去学。', tags: ['打基础'], likes: 42 },
  { id: 70, courseId: 1, author: '自动化打工人', rating: 5, term: '2025 秋季', time: '2025-12-23', content: '学完直接给部门写了个自动处理表格的脚本，实用到飞起。强烈建议所有专业的同学都来上一门。', tags: ['实用', '强烈推荐'], likes: 201 },
  { id: 71, courseId: 1, author: '跨专业', rating: 5, term: '2025 春季', time: '2025-06-29', content: '文科生表示完全跟得上，李老师用生活化的例子讲概念，抽象的东西一下子变直观了。', tags: ['通俗易懂'], likes: 74 },
  { id: 72, courseId: 1, author: '卷王本王', rating: 4, term: '2025 秋季', time: '2025-12-17', content: '课堂内容对得起学分，就是小组项目要主动沟通，遇到划水队友会有点烦。整体还是推荐。', tags: ['项目'], likes: 36 },
  { id: 73, courseId: 1, author: '复习ing', rating: 5, term: '2025 秋季', time: '2025-12-29', content: '期末开卷加项目，压力不大。平时跟着敲代码，期末基本稳过，整体体验很好。', tags: ['给分友好', '体验好'], likes: 59 },
  { id: 6, courseId: 6, author: '矩阵没毛病', rating: 4, term: '2025 秋季', time: '2025-11-28', content: '孙老师逻辑清晰，板书漂亮。就是节奏有点快，走神就跟不上。', tags: ['逻辑清晰', '节奏快'], likes: 64 },
  { id: 7, courseId: 6, author: '期末求过', rating: 3, term: '2025 春季', time: '2025-06-15', content: '内容不难但考试有点绕，平时作业一定要自己做，别指望考前突击。', tags: ['考试有难度'], likes: 38 },
  { id: 8, courseId: 9, author: '极限求生', rating: 3, term: '2025 秋季', time: '2025-12-20', content: '公认的硬课，郑老师讲得很细但进度快，一定要多做课后题。', tags: ['硬课', '要多练'], likes: 120 },
  { id: 9, courseId: 9, author: '奖学金选手', rating: 4, term: '2025 春季', time: '2025-06-08', content: '认真学能拿高分，老师会给平时分兜底。想保研的同学可以冲。', tags: ['给分还行'], likes: 73 },
  { id: 10, courseId: 16, author: 'AI 爱好者', rating: 5, term: '2025 秋季', time: '2025-12-30', content: '韩老师把前沿内容讲得通俗易懂，还能接触到实际项目，强烈推荐。', tags: ['前沿', '有趣'], likes: 168 },
  { id: 11, courseId: 16, author: '蹭课党', rating: 5, term: '2025 秋季', time: '2025-11-20', content: '跨专业来蹭的，课程生动不枯燥，作业少，性价比极高。', tags: ['有趣', '作业少'], likes: 142 },
  { id: 12, courseId: 17, author: '球场见', rating: 5, term: '2025 春季', time: '2025-06-30', content: '郭老师人很 nice，重点是锻炼身体还能拿高分，快乐课。', tags: ['轻松', '给分高'], likes: 99 },
  { id: 13, courseId: 17, author: '运动小白', rating: 4, term: '2025 秋季', time: '2025-11-12', content: '零基础也能打，期末考基础投篮，认真练就行。', tags: ['零基础友好'], likes: 45 },
  { id: 14, courseId: 4, author: '读心术学徒', rating: 5, term: '2025 秋季', time: '2025-12-05', content: '赵老师讲课超有趣，案例丰富，是我大学上过最值的一门通识课。', tags: ['有趣', '开阔视野'], likes: 187 },
  { id: 15, courseId: 3, author: '口语狂魔', rating: 5, term: '2025 秋季', time: '2025-12-12', content: '陈老师口语超棒，课堂氛围轻松，坚持跟读真的能提升口语。', tags: ['口语提升', '氛围好'], likes: 88 },
  { id: 16, courseId: 3, author: '四六级焦虑', rating: 4, term: '2025 春季', time: '2025-06-18', content: '内容偏应试，对四六级帮助很大，但想练口语还是要靠平时多开口。', tags: ['应试友好'], likes: 52 },
  { id: 17, courseId: 5, author: '网络工程师预备', rating: 5, term: '2025 秋季', time: '2025-11-25', content: '刘老师实验设计得很用心，抓包、配置路由器都能动手练，非常实用。', tags: ['实践多', '实用'], likes: 76 },
  { id: 18, courseId: 5, author: '协议背到秃', rating: 4, term: '2025 春季', time: '2025-06-10', content: '知识点密，TCP/IP 要花时间啃，但学明白后收获很大。', tags: ['知识点密'], likes: 41 },
  { id: 19, courseId: 7, author: '物理劝退', rating: 3, term: '2025 秋季', time: '2025-12-08', content: '电磁学公式确实多，周老师讲得可以但节奏快，得自己多刷题。', tags: ['公式多', '要刷题'], likes: 33 },
  { id: 20, courseId: 7, author: '实验达人', rating: 4, term: '2025 春季', time: '2025-06-05', content: '实验部分给分挺厚道，理论考试多刷往年题问题不大。', tags: ['实验给分好'], likes: 29 },
  { id: 21, courseId: 8, author: '哲学入门', rating: 5, term: '2025 秋季', time: '2025-11-18', content: '吴老师讲得深入浅出，很多案例贴近现实，完全不像想象中枯燥。', tags: ['生动', '有深度'], likes: 61 },
  { id: 22, courseId: 10, author: '内核爱好者', rating: 5, term: '2025 秋季', time: '2025-12-15', content: '冯老师讲进程、内存管理很透彻，实验做内核模块非常硬核。', tags: ['硬核', '收获大'], likes: 92 },
  { id: 23, courseId: 10, author: '被进程折磨', rating: 4, term: '2025 春季', time: '2025-06-12', content: '内容难但老师答疑认真，坚持下来对理解计算机底层帮助很大。', tags: ['有难度'], likes: 47 },
  { id: 24, courseId: 11, author: 'SQL 熟练工', rating: 5, term: '2025 秋季', time: '2025-12-03', content: '何老师讲 SQL 和范式很清晰，课程设计做个小系统特别有成就感。', tags: ['实用', '清晰'], likes: 85 },
  { id: 25, courseId: 11, author: '后端预备', rating: 4, term: '2025 春季', time: '2025-06-20', content: '理论和实践结合得好，期末做个数据库项目很锻炼人。', tags: ['项目'], likes: 39 },
  { id: 26, courseId: 12, author: '经济小韭菜', rating: 5, term: '2025 秋季', time: '2025-11-30', content: '高老师讲供需、博弈很生动，案例贴近生活，跨专业也能听懂。', tags: ['生动', '易懂'], likes: 58 },
  { id: 27, courseId: 13, author: '历史迷', rating: 4, term: '2025 春季', time: '2025-06-14', content: '黄老师讲故事能力一流，历史脉络讲得很清楚，考试靠理解不难。', tags: ['故事性强'], likes: 44 },
  { id: 28, courseId: 14, author: '概率小王子', rating: 4, term: '2025 秋季', time: '2025-11-22', content: '徐老师思路清晰，分布、期望讲得明白，作业和考试对得上。', tags: ['思路清晰'], likes: 36 },
  { id: 29, courseId: 15, author: '项目组组长', rating: 5, term: '2025 秋季', time: '2025-12-22', content: '罗老师项目驱动，小组做完整项目，还教团队协作和文档，非常实战。', tags: ['项目驱动', '实战'], likes: 71 },
  { id: 30, courseId: 18, author: '摄影小白', rating: 5, term: '2025 秋季', time: '2025-12-06', content: '林老师从构图到后期手把手教，期末交组照片就能拿高分，性价比超高。', tags: ['实用', '给分高'], likes: 64 },
  { id: 31, courseId: 18, author: '手机党', rating: 4, term: '2025 春季', time: '2025-06-16', content: '没相机用手机也能学，理论加实践结合，学会了拍人像。', tags: ['实用'], likes: 28 },
  { id: 32, courseId: 19, author: '古典乐迷', rating: 5, term: '2025 秋季', time: '2025-11-19', content: '张老师会带我们听大量作品，从巴赫到德彪西，耳朵都被养刁了。', tags: ['陶冶情操', '轻松'], likes: 55 },
  { id: 33, courseId: 20, author: '编译器战士', rating: 4, term: '2025 春季', time: '2025-06-09', content: '硬核课程，梁老师要求严格但讲解到位，写个小编译器收获巨大。', tags: ['硬核', '收获大'], likes: 49 },
  { id: 34, courseId: 21, author: '焊板子', rating: 4, term: '2025 秋季', time: '2025-11-27', content: '邓老师实验课多，动手焊电路、搭门电路挺有意思，就是耗时。', tags: ['动手多'], likes: 31 },
  { id: 35, courseId: 22, author: '想搞钱', rating: 4, term: '2025 春季', time: '2025-06-11', content: '曹老师讲商业计划书和路演很实用，小组做个创业项目能学到不少。', tags: ['实用'], likes: 30 },
  { id: 36, courseId: 23, author: '论文困难户', rating: 5, term: '2025 秋季', time: '2025-12-01', content: '谢老师改稿很认真，从选题到成稿一路带，写作能力提升明显。', tags: ['写作提升'], likes: 42 },
  { id: 37, courseId: 24, author: 'ACM 选手', rating: 5, term: '2025 秋季', time: '2025-12-28', content: '王老师讲动态规划、贪心很精彩，刷题量上去，竞赛和面试都受益。', tags: ['竞赛必备', '精彩'], likes: 134 },
  { id: 38, courseId: 24, author: '面试冲刺', rating: 4, term: '2025 春季', time: '2025-06-07', content: '为找工作来修的，算法题讲得系统，面试手撕代码不慌了。', tags: ['实用'], likes: 67 },
  { id: 39, courseId: 25, author: '逻辑怪', rating: 4, term: '2025 秋季', time: '2025-11-21', content: '宋老师讲集合、图论很清楚，是后续算法和数据库的基础。', tags: ['打基础'], likes: 27 },
  { id: 40, courseId: 26, author: 'CPU 解码', rating: 4, term: '2025 秋季', time: '2025-12-09', content: '董老师把存储、指令、流水线讲得很细，实验用 Logisim 搭电路很有收获。', tags: ['硬核'], likes: 35 },
  { id: 41, courseId: 27, author: 'Java 上岸', rating: 5, term: '2025 秋季', time: '2025-12-19', content: '孟老师面向对象、集合、异常讲得很清楚，课程设计做个小系统超实用。', tags: ['实用', '上手快'], likes: 73 },
  { id: 42, courseId: 28, author: '炼丹师', rating: 5, term: '2025 秋季', time: '2025-12-27', content: '韩老师从线性回归讲到神经网络，还带跑真实数据集，收获满满。', tags: ['前沿', '干货'], likes: 108 },
  { id: 43, courseId: 29, author: '数据搬运工', rating: 4, term: '2025 春季', time: '2025-06-13', content: 'Hadoop、Spark 都讲到了，实验环境搭好能上手跑任务。', tags: ['实用'], likes: 26 },
  { id: 44, courseId: 30, author: '前端入坑', rating: 5, term: '2025 秋季', time: '2025-12-11', content: '欧阳老师从 HTML 到 Vue 都教，期末做个个人网站很有成就感。', tags: ['出作品', '有趣'], likes: 81 },
  { id: 45, courseId: 31, author: 'App 开发者', rating: 4, term: '2025 春季', time: '2025-06-17', content: '许老师项目导向，一学期做个完整 App，安卓知识点覆盖挺全。', tags: ['项目驱动'], likes: 24 },
  { id: 46, courseId: 32, author: '指针受害者', rating: 4, term: '2025 秋季', time: '2025-11-24', content: '蒋老师讲基础很扎实，指针部分多花点时间就能过，入门很好。', tags: ['入门', '打基础'], likes: 38 },
  { id: 47, courseId: 33, author: '积分恐惧', rating: 3, term: '2025 秋季', time: '2025-12-14', content: '公认难课，杜老师讲得可以但进度快，多元积分要大量刷题。', tags: ['硬课', '要刷题'], likes: 66 },
  { id: 48, courseId: 34, author: '工科数学人', rating: 4, term: '2025 春季', time: '2025-06-08', content: '崔老师讲复变和积分变换逻辑清晰，对后续信号处理很有用。', tags: ['逻辑清晰'], likes: 23 },
  { id: 49, courseId: 35, author: '实验服常备', rating: 4, term: '2025 秋季', time: '2025-11-16', content: '秦老师实验多，动手比纯理论有意思，考试偏基础。', tags: ['实验多'], likes: 22 },
  { id: 50, courseId: 36, author: '力学发烧友', rating: 4, term: '2025 秋季', time: '2025-12-07', content: '钱老师力学部分讲得扎实，和高中衔接自然，认真学不难。', tags: ['打基础'], likes: 32 },
  { id: 51, courseId: 37, author: '仪器杀手', rating: 5, term: '2025 春季', time: '2025-06-21', content: '康老师给分厚道，实验报告认真写基本高分，动手也很有趣。', tags: ['给分高', '动手'], likes: 46 },
  { id: 52, courseId: 38, author: '当代大学生', rating: 4, term: '2025 秋季', time: '2025-11-13', content: '尹老师不照本宣科，讨论很多现实话题，作业少给分不错。', tags: ['作业少'], likes: 40 },
  { id: 53, courseId: 39, author: '理论课选手', rating: 4, term: '2025 春季', time: '2025-06-19', content: '姚老师讲理论结合时政，期末开卷不难，认真听有收获。', tags: ['作业少'], likes: 37 },
  { id: 54, courseId: 40, author: '划水党', rating: 5, term: '2025 秋季', time: '2025-11-15', content: '潘老师讲热点时事很精彩，学分好拿，快乐课。', tags: ['轻松', '给分高'], likes: 53 },
  { id: 55, courseId: 41, author: '听力渣', rating: 4, term: '2025 春季', time: '2025-06-15', content: '陆老师注重听说训练，课堂互动多，坚持练习听力提升明显。', tags: ['听说训练'], likes: 30 },
  { id: 56, courseId: 42, author: '外企预备', rating: 5, term: '2025 秋季', time: '2025-12-04', content: '任老师教商务邮件、谈判用语很实用，为实习和求职加分。', tags: ['实用', '拓展'], likes: 34 },
  { id: 57, courseId: 43, author: '营销学徒', rating: 4, term: '2025 秋季', time: '2025-11-26', content: '龚老师案例丰富，4P、定位这些讲得透彻，期末做个营销方案很锻炼。', tags: ['案例多'], likes: 29 },
  { id: 58, courseId: 44, author: '理财入门', rating: 4, term: '2025 春季', time: '2025-06-12', content: '廖老师讲货币、利率、理财很接地气，学会看财经新闻了。', tags: ['视野开阔'], likes: 25 },
  { id: 59, courseId: 45, author: '文化人类学', rating: 5, term: '2025 秋季', time: '2025-12-13', content: '方老师博学，中西方价值观、习俗对比讲得有趣，视野打开了。', tags: ['有趣', '开阔视野'], likes: 48 },
  { id: 60, courseId: 46, author: '影迷本迷', rating: 5, term: '2025 秋季', time: '2025-12-24', content: '彭老师带我们看经典影片并分析镜头语言，轻松又有收获，期末写影评。', tags: ['轻松', '有趣'], likes: 79 },
  { id: 61, courseId: 46, author: '爆米花电影', rating: 5, term: '2025 春季', time: '2025-06-28', content: '边看电影边学知识，是我这学期最享受的一门课。', tags: ['轻松'], likes: 57 },
  { id: 62, courseId: 47, author: '国学爱好者', rating: 4, term: '2025 秋季', time: '2025-11-23', content: '邱老师带读论语、庄子，讲解有深度，适合静下心来读经典。', tags: ['陶冶情操'], likes: 21 },
  { id: 63, courseId: 48, author: '柔韧小白', rating: 5, term: '2025 秋季', time: '2025-12-16', content: '郭老师耐心纠正动作，身体柔韧变好还能放松身心，给分也高。', tags: ['轻松', '锻炼'], likes: 33 },
]

const selectedCourseId = ref(2)
const sortBy = ref('latest')

// 从路由参数同步课程，支持从「大众课程推荐」点击跳转
watch(
  () => route.params.courseId,
  (id) => {
    const n = Number(id)
    if (id != null && courses.some((c) => c.id === n)) selectedCourseId.value = n
  },
  { immediate: true }
)
const ratingFilter = ref(0)
const showComposer = ref(false)
const newRating = ref(5)
const newContent = ref('')

const selectedCourse = computed(() => courses.find((c) => c.id === selectedCourseId.value))

const courseReviews = computed(() => reviews.filter((r) => r.courseId === selectedCourseId.value))

const ratingSummary = computed(() => {
  const list = courseReviews.value
  const total = list.length
  const avg = total ? (list.reduce((s, r) => s + r.rating, 0) / total).toFixed(1) : '0.0'
  const dist = [5, 4, 3, 2, 1].map((star) => {
    const count = list.filter((r) => r.rating === star).length
    return { star, count, pct: total ? Math.round((count / total) * 100) : 0 }
  })
  return { total, avg, dist }
})

const sortedReviews = computed(() => {
  let list = [...courseReviews.value]
  if (ratingFilter.value > 0) list = list.filter((r) => r.rating === ratingFilter.value)
  if (sortBy.value === 'useful') list.sort((a, b) => b.likes - a.likes)
  else list.sort((a, b) => b.time.localeCompare(a.time))
  return list
})

function selectCourse(id) {
  selectedCourseId.value = Number(id)
}

function submitReview() {
  if (!newContent.value.trim()) return
  const now = new Date()
  const time = now.toISOString().slice(0, 10)
  reviews.unshift({
    id: Date.now(),
    courseId: selectedCourseId.value,
    author: '我',
    rating: newRating.value,
    term: '2026 秋季',
    time,
    content: newContent.value.trim(),
    tags: [],
    likes: 0,
  })
  newContent.value = ''
  newRating.value = 5
  showComposer.value = false
}
</script>

<template>
  <div class="reviews-page">
    <section class="page-hero">
      <div class="hero-deco" aria-hidden="true"></div>
      <div class="container">
        <nav class="breadcrumb">
          <RouterLink to="/">首页</RouterLink>
          <span class="crumb-sep">/</span>
          <span>课程评价</span>
        </nav>
        <h1 class="page-title">课程评价</h1>
        <p class="page-desc">真实选课学生的评分与点评，授课质量、给分情况一目了然，选课有据可依。</p>
      </div>
    </section>

    <section class="section body-section">
      <div class="container">
        <!-- 课程选择器 -->
        <div class="selector-card">
          <div class="selector-head">
            <label class="selector-label" for="course-select">选择课程</label>
            <button class="btn btn-primary" @click="showComposer = !showComposer">写评价</button>
          </div>
          <div class="selector-body">
            <select id="course-select" class="course-select" :value="selectedCourseId" @change="selectCourse($event.target.value)">
              <optgroup v-for="cat in ['公共必修', '专业必修', '通识选修', '专业选修']" :key="cat" :label="cat">
                <option v-for="c in courses.filter((x) => x.category === cat)" :key="c.id" :value="c.id">
                  {{ c.name }}（{{ c.teacher }}）
                </option>
              </optgroup>
            </select>
            <div class="course-meta">
              <span>{{ selectedCourse.teacher }} · {{ selectedCourse.college }}</span>
              <span class="cat-badge" :class="'cat-' + selectedCourse.category">{{ selectedCourse.category }}</span>
            </div>
          </div>
        </div>

        <!-- 写评价表单 -->
        <div v-if="showComposer" class="composer">
          <h3 class="composer-title">写下你的评价</h3>
          <div class="rating-input">
            <span class="rating-label">评分</span>
            <button v-for="n in 5" :key="n" class="star-btn" :class="{ on: n <= newRating }" @click="newRating = n">
              <svg viewBox="0 0 24 24" :fill="n <= newRating ? 'currentColor' : 'none'" :stroke="n <= newRating ? 'none' : 'currentColor'" stroke-width="1.5">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          </div>
          <textarea v-model="newContent" class="composer-textarea" rows="4" placeholder="分享你对这门课的真实体验：授课质量、给分情况、作业量……"></textarea>
          <div class="composer-actions">
            <button class="btn btn-ghost" @click="showComposer = false">取消</button>
            <button class="btn btn-primary" :disabled="!newContent.trim()" @click="submitReview">发布评价</button>
          </div>
        </div>

        <div class="content-grid">
          <!-- 评分概览 -->
          <aside class="summary-card">
            <div class="summary-score">
              <span class="big-score">{{ ratingSummary.avg }}</span>
              <div>
                <div class="stars">
                  <svg v-for="n in 5" :key="n" viewBox="0 0 24 24" :fill="n <= Math.round(ratingSummary.avg) ? 'currentColor' : '#e2e8f0'">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <p class="summary-total">{{ ratingSummary.total }} 条评价</p>
              </div>
            </div>
            <div class="dist-list">
              <div v-for="d in ratingSummary.dist" :key="d.star" class="dist-row">
                <span class="dist-label">{{ d.star }} 星</span>
                <div class="dist-bar"><div class="dist-fill" :style="{ width: d.pct + '%' }"></div></div>
                <span class="dist-count">{{ d.count }}</span>
              </div>
            </div>
          </aside>

          <!-- 评价列表 -->
          <div class="reviews-main">
            <div class="list-controls">
              <div class="rating-filters">
                <button class="filter-chip" :class="{ active: ratingFilter === 0 }" @click="ratingFilter = 0">全部</button>
                <button v-for="n in [5, 4, 3, 2, 1]" :key="n" class="filter-chip" :class="{ active: ratingFilter === n }" @click="ratingFilter = n">
                  {{ n }} 星
                </button>
              </div>
              <div class="sort-box">
                <label for="review-sort">排序</label>
                <select id="review-sort" v-model="sortBy">
                  <option value="latest">最新</option>
                  <option value="useful">最有帮助</option>
                </select>
              </div>
            </div>

            <div v-if="sortedReviews.length" class="review-list">
              <article v-for="r in sortedReviews" :key="r.id" class="review-card">
                <div class="review-head">
                  <div class="author">
                    <span class="avatar">{{ r.author.slice(0, 1) }}</span>
                    <div>
                      <span class="author-name">{{ r.author }}</span>
                      <span class="review-term">{{ r.term }} · {{ r.time }}</span>
                    </div>
                  </div>
                  <div class="stars small">
                    <svg v-for="n in 5" :key="n" viewBox="0 0 24 24" :fill="n <= r.rating ? 'currentColor' : '#e2e8f0'">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                </div>
                <p class="review-content">{{ r.content }}</p>
                <div class="review-foot">
                  <div class="review-tags">
                    <span v-for="t in r.tags" :key="t" class="tag">{{ t }}</span>
                  </div>
                  <button class="like-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                    </svg>
                    {{ r.likes }}
                  </button>
                </div>
              </article>
            </div>

            <div v-else class="empty-state">
              <h3>暂无评价</h3>
              <p>该课程还没有评价，来写下第一条吧。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.reviews-page {
  background:
    radial-gradient(880px 540px at 0% 10%, rgba(99, 102, 241, 0.22), transparent 62%),
    radial-gradient(760px 480px at 105% 42%, rgba(245, 158, 11, 0.16), transparent 62%),
    radial-gradient(700px 460px at 32% 100%, rgba(168, 85, 247, 0.18), transparent 62%),
    linear-gradient(180deg, #f3e8ff 0%, var(--bg) 100%);
}

/* 头图 */
.page-hero {
  position: relative;
  overflow: hidden;
  padding: 64px 0 56px;
  background: var(--gradient-soft);
  border-bottom: 1px solid var(--border);
}
.hero-deco {
  position: absolute; inset: 0;
  background:
    radial-gradient(520px 320px at 8% -10%, rgba(139, 92, 246, 0.14), transparent 60%),
    radial-gradient(560px 360px at 95% 0%, rgba(168, 85, 247, 0.12), transparent 60%);
  pointer-events: none;
}
.breadcrumb { position: relative; display: flex; align-items: center; gap: 8px; font-size: 14px; color: var(--text-muted); margin-bottom: 20px; }
.breadcrumb a:hover { color: var(--primary); }
.crumb-sep { color: var(--text-faint); }
.page-title { position: relative; font-size: clamp(30px, 4vw, 44px); font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; margin-bottom: 12px; }
.page-desc { position: relative; font-size: 17px; color: var(--text-muted); max-width: 640px; }

.body-section { padding-top: 40px; }

/* 选择器 */
.selector-card {
  padding: 22px 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  margin-bottom: 24px;
}
.selector-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.selector-label { font-size: 14px; font-weight: 700; }
.selector-body { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.course-select {
  flex: 1;
  min-width: 260px;
  padding: 11px 14px;
  font-size: 15px;
  font-weight: 600;
  font-family: inherit;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  outline: none;
  cursor: pointer;
}
.course-select:focus { border-color: var(--primary); }
.course-meta { display: flex; align-items: center; gap: 12px; font-size: 14px; color: var(--text-muted); flex-wrap: wrap; }
.cat-badge { padding: 4px 11px; font-size: 12px; font-weight: 700; border-radius: 999px; }
.cat-badge.cat-公共必修 { color: #7c3aed; background: #f3e8ff; }
.cat-badge.cat-专业必修 { color: #7c3aed; background: #f3e8ff; }
.cat-badge.cat-通识选修 { color: #059669; background: #ecfdf5; }
.cat-badge.cat-专业选修 { color: #b7791f; background: #fef3c7; }

/* 写评价 */
.composer {
  padding: 24px;
  background: var(--surface);
  border: 1px solid #d9c6f4;
  border-radius: var(--radius-lg);
  margin-bottom: 24px;
}
.composer-title { font-size: 16px; font-weight: 700; margin-bottom: 16px; }
.rating-input { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.rating-label { font-size: 14px; color: var(--text-muted); }
.star-btn { color: #e2e8f0; transition: color 0.1s ease, transform 0.1s ease; }
.star-btn.on { color: #f0a500; }
.star-btn:hover { transform: scale(1.1); }
.star-btn svg { width: 26px; height: 26px; }
.composer-textarea {
  width: 100%;
  padding: 14px;
  font-size: 14px;
  font-family: inherit;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  resize: vertical;
  outline: none;
}
.composer-textarea:focus { border-color: var(--primary); }
.composer-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; }

/* 内容网格 */
.content-grid { display: grid; grid-template-columns: 300px 1fr; gap: 24px; align-items: start; }

.summary-card {
  padding: 24px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 88px;
}
.summary-score { display: flex; align-items: center; gap: 18px; margin-bottom: 20px; }
.big-score { font-size: 52px; font-weight: 800; letter-spacing: -0.03em; color: var(--primary-700); line-height: 1; }
.summary-total { font-size: 13px; color: var(--text-muted); margin-top: 6px; }
.stars { display: flex; gap: 2px; color: #f0a500; }
.stars svg { width: 20px; height: 20px; }
.stars.small svg { width: 15px; height: 15px; }
.dist-list { display: flex; flex-direction: column; gap: 8px; }
.dist-row { display: flex; align-items: center; gap: 10px; }
.dist-label { font-size: 12px; color: var(--text-muted); width: 30px; flex-shrink: 0; }
.dist-bar { flex: 1; height: 8px; background: var(--bg); border-radius: 999px; overflow: hidden; }
.dist-fill { height: 100%; background: var(--gradient); border-radius: 999px; }
.dist-count { font-size: 12px; color: var(--text-faint); width: 20px; text-align: right; }

/* 列表 */
.list-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
.rating-filters { display: flex; gap: 6px; flex-wrap: wrap; }
.filter-chip { padding: 6px 14px; font-size: 13px; font-weight: 600; color: var(--text-muted); background: var(--surface); border: 1px solid var(--border); border-radius: 999px; transition: all 0.15s ease; }
.filter-chip:hover { color: var(--primary); border-color: #d9c6f4; }
.filter-chip.active { color: #fff; background: var(--gradient); border-color: transparent; }
.sort-box { display: flex; align-items: center; gap: 8px; }
.sort-box label { font-size: 13px; color: var(--text-muted); }
.sort-box select { padding: 7px 12px; font-size: 13px; font-weight: 600; font-family: inherit; color: var(--text); border: 1px solid var(--border); border-radius: 8px; outline: none; cursor: pointer; }

.review-list { display: flex; flex-direction: column; gap: 16px; }
.review-card { padding: 20px 22px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); }
.review-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.author { display: flex; align-items: center; gap: 10px; }
.avatar { display: grid; place-items: center; width: 38px; height: 38px; font-size: 15px; font-weight: 700; color: #fff; background: var(--gradient); border-radius: 50%; }
.author-name { display: block; font-size: 14px; font-weight: 700; }
.review-term { font-size: 12px; color: var(--text-faint); }
.review-content { font-size: 14px; color: var(--text); line-height: 1.7; margin-bottom: 14px; }
.review-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.review-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.tag { padding: 3px 9px; font-size: 12px; color: var(--primary); background: var(--primary-soft); border-radius: 6px; }
.like-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; color: var(--text-muted); transition: color 0.15s ease; }
.like-btn svg { width: 15px; height: 15px; }
.like-btn:hover { color: var(--primary); }

.empty-state { text-align: center; padding: 48px 24px; background: var(--surface); border: 1px dashed var(--border); border-radius: var(--radius); }
.empty-state h3 { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
.empty-state p { font-size: 14px; color: var(--text-muted); }

/* 按钮 */
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 10px 20px; font-size: 14px; font-weight: 600; border-radius: 10px; transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease; }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary { color: #fff; background: var(--gradient); box-shadow: var(--shadow-md); }
.btn-primary:hover:not(:disabled) { box-shadow: var(--shadow-lg); transform: translateY(-1px); }
.btn-ghost { color: var(--text-muted); }
.btn-ghost:hover { background: var(--bg); }

/* 响应式 */
@media (max-width: 900px) {
  .content-grid { grid-template-columns: 1fr; }
  .summary-card { position: static; }
}
@media (max-width: 560px) {
  .big-score { font-size: 42px; }
}
</style>
