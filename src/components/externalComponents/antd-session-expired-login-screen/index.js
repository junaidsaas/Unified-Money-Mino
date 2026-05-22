import React, { Component } from 'react';
import { Form, Button } from 'antd';
import { HTTP, SetUserData } from '../../services'
import { AntInput } from '../antd-fields';

import './styles.less';

// const FormItem = Form.Item;

class SessionExpiredLoginScreen extends Component {
	constructor(props) {
		super(props);
		this.state = { loader: false };
	}//End constructor

	submitForm = (values) => {
		console.log(values);
		this.setState({ loader: true });
		HTTP('post', '/login/post/index/se/ig', values).then(res => {
			this.setState({ loader: false });
			if (res) {
				SetUserData(res.data);
				window.sessionExpire = false;
				window.location.reload();
			}//End if condition
		});
	}//End function

	render() {
		// const { getFieldDecorator } = this.props.form;
		const data = this.props;
		return (
			<div className="l_c">
				{data.show &&
					<div className="container">

						<Form className="form form-style" onFinish={this.submitForm} layout="vertical">
							<div className="content">
								<h1 className="m-0">Session expire</h1>
								<p className="m-0">Your session has expired. Please login again to continue working.</p>
							</div>

							<AntInput label="Username" feedback name="username" placeholder="Please type username" reqMsg="Required" preIcon="user" />
							<AntInput label="Password" feedback name="password" type="password" placeholder="Please type password" className="hide_eye" reqMsg="Required" preIcon="lock" />

							<hr className="hr" /><br />
							<div className="text-right">
								<Button className="abtn-primary w-full" type="primary" size="large" htmlType="submit" loading={this.state.loader}>Login</Button>
							</div>
						</Form>

					</div>
				}
			</div>
		);//End return
	}//End render
}//End class

export default SessionExpiredLoginScreen;