import React, { Component } from 'react'
import PageTitle from '../../mutual/pageTitle';
import { Button } from 'antd';
import ScreenLoader from '../../../externalComponents/screen-loader'
import DataTable from '../../../externalComponents/andt-data-table-component';
import { HTTP, SaveArrLocalStorage } from '../../../services';
import './styles.less';

class TicketLog extends Component {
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
      }, {
        title: 'Ticket Number',
        dataIndex: 'ref_number',
        width: '15%',
        sorter: (a, b) => a.ref_number.localeCompare(b.ref_number),
      }, {
        title: 'Subject',
        dataIndex: 'subject',
        width: '45%',
        sorter: (a, b) => a.subject.localeCompare(b.subject)
      }, {
        title: 'Status',
        dataIndex: 'status',
        width: '15%',
        sorter: (a, b) => a.status.localeCompare(b.status),
        render: (a, b) => <Button onClick={() => SaveArrLocalStorage(b, "ticket")} className={`w-full ${b.btnClass}`}>{a}</Button>
      }, {
        title: 'Last Updated',
        dataIndex: 'last_updated',
        width: '20%',
        sorter: (a, b) => a.last_updated.localeCompare(b.last_updated),
      }];
    const st = this.state;
    return (
      <div>
        <PageTitle
          titleIcon="las la-ticket-alt"
          titleSpan="My"
          titleHeading="Ticket"
          titleDesc="Use lists to organize separate groups of subscribers e.g. customers and employees."
          breadcrumb={[
            { label: 'My Ticket' }
          ]}
        />
        <div className="container ticket-log">
          <ScreenLoader active={st.loader}>
            <DataTable
              columns={columns}
              dataSource={st.data}
              showSizeChanger={true}
              pagination={{ itemDetails: true, showOnSinglePage: true }}
              customFilter="true"
              customFilterLabel="Filter by"
              customFilterCol={[
                { label: 'Ticket Number', value: 'ref_number' },
                { label: 'Subject', value: 'subject' },
                { label: 'status', value: 'status' },
                { label: 'Last Updated', value: 'last_updated' },
              ]}
            />
          </ScreenLoader>
        </div>
      </div>
    )//End return
  }//End render
  componentDidMount() {
    this.setState({ loader: true });
    HTTP('post', '/ticket/get/list').then(res => {
      // console.log(res);
      this.setState({ loader: false });
      if (!res) { return false; }
      this.setState({ data: res.data });
    });
  }//End componentDidMount
}//End class
export default TicketLog