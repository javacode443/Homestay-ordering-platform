	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import minsuxinxi from '@/views/minsuxinxi/list'
	import systemintro from '@/views/systemintro/list'
	import yonghu from '@/views/yonghu/list'
	import chat from '@/views/chat/list'
	import minsuleixing from '@/views/minsuleixing/list'
	import storeup from '@/views/storeup/list'
	import config from '@/views/config/list'
	import discussminsuxinxi from '@/views/discussminsuxinxi/list'
	import users from '@/views/users/list'
	import shangjia from '@/views/shangjia/list'
	import minsuyuding from '@/views/minsuyuding/list'
	import shangjiaRegister from '@/views/shangjia/register'
	import shangjiaCenter from '@/views/shangjia/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/shangjiaCenter',
			name: '商家个人中心',
			component: shangjiaCenter
		}
		,{
			path: '/news',
			name: '房源资讯',
			component: news
		}
		,{
			path: '/minsuxinxi',
			name: '民宿信息',
			component: minsuxinxi
		}
		,{
			path: '/systemintro',
			name: '网站介绍',
			component: systemintro
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/chat',
			name: '客服聊天',
			component: chat
		}
		,{
			path: '/minsuleixing',
			name: '民宿类型',
			component: minsuleixing
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/discussminsuxinxi',
			name: '民宿信息评论',
			component: discussminsuxinxi
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/shangjia',
			name: '商家',
			component: shangjia
		}
		,{
			path: '/minsuyuding',
			name: '民宿预订',
			component: minsuyuding
		}
		]
	},
	{
		path: '/shangjiaRegister',
		name: '商家注册',
		component: shangjiaRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
