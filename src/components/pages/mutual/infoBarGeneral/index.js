import React, { Component } from 'react'
import { Alert } from 'antd';
import { GetUserData } from '../../../services';

class InfoBarGeneral extends Component {
  state = {
    userData: GetUserData() ? GetUserData() : null
  }

  render() {
    const st = this.state;
    return (
      (st.userData && st.userData.general_user_ref_id) ?
        <div className="app-container p-b-0-imp">
          <Alert message={
            st.userData.infoBar && <div>
            <strong>{st.userData.infoBar.paypalText}</strong>&nbsp; {st.userData.infoBar.paypalEmail}
            {/* ,&nbsp;&nbsp;&nbsp; */}
            <br/>
            <strong>{st.userData.infoBar.cashAppText}</strong>&nbsp; {st.userData.infoBar.cashAppCode}
            </div>
          } type="warning" showIcon />
        </div>
        :
        <span></span>
    )//End return
  }//End render
}//End class

export default InfoBarGeneral;