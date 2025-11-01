<template>
	<div>
		<div class="register_view">
			<el-form :model="registerForm" class="register_form">
				<div class="title_view">{{projectName}}注册</div>
				<div class="list_item">
					<div class="list_label">商家账号：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiazhanghao" 
						 placeholder="请输入商家账号"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">商家密码：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiamima" 
						 placeholder="请输入商家密码"
						 type="password"
						 />
				</div>
				<div class="list_item">
					<div class="list_label">确认商家密码：</div>
					<el-input class="list_inp" v-model="registerForm.shangjiamima2" type="password" placeholder="请输入确认商家密码" />
				</div>
				<div class="list_item">
					<div class="list_label">商家名称：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiamingcheng" 
						 placeholder="请输入商家名称"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">联系电话：</div>
					<el-input class="list_inp"
						 v-model="registerForm.lianxidianhua" 
						 placeholder="请输入联系电话"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">商家地址：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiadizhi" 
						 placeholder="请输入商家地址"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">联系人：</div>
					<el-input class="list_inp"
						 v-model="registerForm.lianxiren" 
						 placeholder="请输入联系人"
						 type="text"
						/>
				</div>
				<div class="list_btn">
					<el-button class="register" type="success" @click="handleRegister">注册</el-button>
					<div class="r-login" @click="close">已有账号，直接登录</div>
				</div>
			</el-form>
		</div>
	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
	} from 'vue';
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context?.$project.projectName
	//获取注册类型
	import { useRoute } from 'vue-router';
	const route = useRoute()
	const tableName = ref('shangjia')
	
	const registerForm = ref({
	})
	const init=()=>{
	}
	// 多级联动参数
	//注册按钮
	const handleRegister = () => {
		let url = tableName.value +"/register";
		if((!registerForm.value.shangjiazhanghao)){
			context?.$toolUtil.message(`商家账号不能为空`,'error')
			return false
		}
		if((!registerForm.value.shangjiamima)){
			context?.$toolUtil.message(`商家密码不能为空`,'error')
			return false
		}
		if((!registerForm.value.shangjiamingcheng)){
			context?.$toolUtil.message(`商家名称不能为空`,'error')
			return false
		}
		if(registerForm.value.lianxidianhua&&(!context?.$toolUtil.isPhone(registerForm.value.lianxidianhua))){
			context?.$toolUtil.message(`联系电话应输入电话格式`,'error')
			return false
		}
		
		context?.$http({
			url:url,
			method:'post',
			data:registerForm.value
		}).then(res=>{
			context?.$toolUtil.message('注册成功','success', obj=>{
				context?.$router.push({
					path: "/login"
				});
			})
		})
	}
	//公共方法
	const getUUID=()=> {
		return new Date().getTime();
	}
	//返回登录
	const close = () => {
		context?.$router.push({
			path: "/login"
		});
	}
	init()
</script>
<style lang="scss" scoped>
	
	.register_view {
		background-repeat: no-repeat;
		flex-direction: column;
		background-size: cover;
		background: url(http://clfile.zggen.cn/20231005/6f942d87e2e645d0bc52b1cf4454beb8.png);
		display: flex;
		min-height: 100vh;
		justify-content: center;
		align-items: center;
		position: relative;
		background-position: center center;
		// 表单盒子
		.register_form {
			border-radius: 0;
			padding: 30px 0 60px;
			box-shadow: 4px 0 6px rgba(0,0,0,0.5);
			background: #fff;
			display: flex;
			width: 800px;
			flex-wrap: wrap;
		}
		// 标题样式
		.title_view {
			padding: 30px 0 30px 40px;
			margin: 0 0 20px -20px;
			color: #fff;
			background: rgba(75,137,243,1);
			width: 94%;
			font-size: 20px;
			text-align: left;
		}
		// item盒子
		.list_item {
			margin: 10px auto;
			display: flex;
			width: 83%;
			justify-content: flex-start;
			align-items: center;
			// label
			.list_label {
				width: 90px;
				font-size: 14px;
				box-sizing: border-box;
				text-align: center;
			}
			// 输入框
			:deep(.list_inp) {
				border: 1px solid #ddd;
				padding: 0 10px;
				width: calc(100% - 90px);
				line-height: 36px;
				box-sizing: border-box;
				height: 36px;
				//去掉默认样式
				.el-input__wrapper{
					border: none;
					box-shadow: none;
					background: none;
					border-radius: 0;
					height: 100%;
					padding: 0;
				}
				.is-focus {
					box-shadow: none !important;
				}
			}
		}
		//按钮盒子
		.list_btn {
			margin: 20px auto 0;
			display: flex;
			width: 100%;
			justify-content: center;
			align-items: center;
			flex-wrap: wrap;
			//注册按钮
			.register {
					border: none;
					border-radius: 0;
					color: #fff;
					background: rgba(75,137,243,1);
					width: 83%;
					font-size: 20px;
					height: 50px;
			}
			//注册按钮悬浮样式
			.register:hover {
				border: none;
				border-radius: 0;
				background: rgba(75,137,243,0.5);
				width: 83%;
				font-size: 20px;
				height: 50px;
			}
			//已有账号
			.r-login {
				cursor: pointer;
				padding: 20px 0 0;
				color: #999;
				width: 100%;
				font-size: 12px;
				text-align: center;
			}
		}
	}
</style>