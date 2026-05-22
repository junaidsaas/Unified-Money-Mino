import React, { Component } from 'react'
import PageTitle from '../mutual/pageTitle';
import ScreenLoader from '../../externalComponents/screen-loader'
import DataTable from '../../externalComponents/andt-data-table-component';
import { HTTP } from '../../services';


class GiftSent extends Component {
  state = {
    loader: false,
    data: [],
  }
  render() {
    const columns = [
      {
        title: 'Sr',
        dataIndex: 'key',
        width: '5%',
        sorter: (a, b) => a.key - b.key,
      },{
        title: 'Full Name (Username)',
        dataIndex: 'name',
        width: '20%',
        sorter: (a, b) => a.name.localeCompare(b.name),
      }, {
      //   title: 'Board Name',
      //   dataIndex: 'board_name',
      //   width: '20%',
      //   sorter: (a, b) => a.board_name.localeCompare(b.board_name)
      // }, {
        title: 'Sent on Level',
        dataIndex: 'sent_on_level',
        width: '12%',
        sorter: (a, b) => a.sent_on_level.localeCompare(b.sent_on_level)
      }, {
        title: 'Amount',
        dataIndex: 'amount',
        width: '10%',
        sorter: (a, b) => a.amount.localeCompare(b.amount)
      }, {
        title: 'Email Address',
        dataIndex: 'email',
        width: '20%',
        sorter: (a, b) => a.email.localeCompare(b.email),
      }, {
        title: 'Contact Number',
        dataIndex: 'contact_number',
        width: '18%',
        sorter: (a, b) => a.contact_number.localeCompare(b.contact_number),
        render : (e) => <div>{e ? e : '-'}</div>
      }];
    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-dolly"
          titleSpan="Gift"
          titleHeading="Sent"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'Gift Sent' }
          ]}
        />
        <div className="container">
          <ScreenLoader active={st.loader}>
            <DataTable
              columns={columns}
              dataSource={st.data}
              showSizeChanger={true}
              pagination={{ itemDetails: true, showOnSinglePage: true }}
              customFilter="true"
              customFilterLabel="Filter by"
              customFilterCol={[
                { label: 'Full Name (Username)', value: 'name' },
                { label: 'Sent on Level', value: 'sent_on_level' },
                { label: 'Amount', value: 'amount' },
                { label: 'Email Address', value: 'email' },
                { label: 'Contact Number', value: 'contact_number' }
              ]}
            />
          </ScreenLoader>
        </div>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('post', '/gift/get/giftSent').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default GiftSent