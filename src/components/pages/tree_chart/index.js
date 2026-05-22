import React, { Component } from 'react'
import PageTitle from '../mutual/pageTitle';
import OrgChart from '../mutual/orgChart';

class GiftPerson extends Component {
  render() {
    return (
      <div>
        <PageTitle
          titleIcon="las la-sitemap"
          titleSpan="Tree"
          titleHeading="View"
          titleDesc="Tree chart and tree list of your all referral users with there current status."
          breadcrumb={[
            { label: 'Overview' }
          ]}
        />
        <OrgChart />
      </div>
    )//End return
  }//End render
}//End class
export default GiftPerson