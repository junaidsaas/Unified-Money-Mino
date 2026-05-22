import React, { Component } from 'react';
import RegistrationForm from '../login-registration/partials/registration';
import ConfirmEmail from '../login-registration/confirm-email';
import { LoadArrLocalStorage } from '../services';

import './styles.less';

class ExternalWebComponent extends Component {
    render() {
        const pn = this.props.match.params.pageName;
        return (
            <div className="external-page-container">
                {pn === 'registrationForm' &&
                    <React.Fragment>
                        <h3 className="fs-19 m-0 m-b-5">New To Unified Money Minds? <span style={{color:'#ea7330'}}>Sign Up Today!</span></h3>
                        <p className="fs-15">Complete the below form to get instant access.</p>
                        <RegistrationForm external={true} />
                    </React.Fragment>
                }
                {pn === 'confirmEmail' && <ConfirmEmail extData={LoadArrLocalStorage(this.props.match.params.data, true, "/login")} />}
            </div>
        );//End return
    }//End render
}//End class

export default ExternalWebComponent;