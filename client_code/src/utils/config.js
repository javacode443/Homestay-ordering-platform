const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '新闻资讯管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'房源资讯',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '民宿信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'民宿信息',
							url:'/index/minsuxinxiList'
						},
					]
				},
				{
					name: '客服聊天管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'客服聊天',
							url:'chat'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "踏雪阁民宿订购平台"
        } 
    }
}
export default config
