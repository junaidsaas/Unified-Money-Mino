import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'antd';
import { connect } from 'react-redux';
import StoreGet from '../../../store/get';
import StorePost from '../../../store/post';
import { SaveArrLocalStorage } from '../../services';
import './styles.css';

const { SubMenu } = Menu;

class NavigationHr extends Component {

  state = { current: 'overview', };
  handleClick = e => {
    //console.log(e);
    let key = e.key.split('_')[0];
    SaveArrLocalStorage(key, false, 'sideMenu');
    this.props.post_stv('sideNavMenu', key);
    this.setState({ current: e.key });
  };

  render() {
    return (
      <div>
        <Menu className="box-nav" onClick={this.handleClick} selectedKeys={this.state.current} mode="horizontal">
          <Menu.Item key="overview">
            <NavLink exact to="/e/overview"><i className="las la-home" /> <span>Overview</span></NavLink>
          </Menu.Item>
          <SubMenu title={<span><i className="las la-ship" /><span>Import</span></span>}>
            <Menu.Item key="import_1"><NavLink exact to="/e/importForm"><i className="las la-file-import" /> <span>IMP Form</span></NavLink></Menu.Item>
            <Menu.Item key="import_2"><NavLink exact to="/e/importLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu title={<span><i className="las la-arrow-alt-circle-down" /><span>Purchase Order</span></span>}>
            <Menu.Item key="po_1"><NavLink exact to="/e/purchaseOrderForm"><i className="las la-file-medical" /> <span>PO Form</span></NavLink></Menu.Item>
            <Menu.Item key="po_2"><NavLink exact to="/e/purchaseOrderReceiveForm"><i className="las la-cart-plus" /> <span>PO Receive Form</span></NavLink></Menu.Item>
            <Menu.Item key="po_3"><NavLink exact to="/e/purchaseOrderLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu title={<span><i className="las la-arrow-alt-circle-up" /><span>Sale Order</span></span>}>
            <Menu.Item key="so_1"><NavLink exact to="/e/saleOrderForm"><i className="las la-file-export" /> <span>SO Form</span></NavLink></Menu.Item>
            <Menu.Item key="so_2"><NavLink exact to="/e/saleOrderDeliveryForm"><i className="las la-truck" /> <span>SO Delivery Form</span></NavLink></Menu.Item>
            <Menu.Item key="so_3"><NavLink exact to="/e/saleOrderLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu title={<span><i className="las la-book-open" /><span>GJ Entries</span></span>}>
            <Menu.Item key="gj_1"><NavLink exact to="/e/generalJournalForm"><i className="las la-file-signature" /> <span>General Journal</span></NavLink></Menu.Item>
            <Menu.Item key="gj_2"><NavLink exact to="/e/generalJournalLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu title={<span><i className="las la-retweet" /><span>Vouchers</span></span>}>
            <Menu.ItemGroup title="Payment">
              <Menu.Item key="voucher_1"><NavLink exact to="/e/paymentVoucherForm"><i className="las la-caret-square-right" /> <span>Pay Form</span></NavLink></Menu.Item>
              <Menu.Item key="voucher_2"><NavLink exact to="/e/paymentVoucherLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
            </Menu.ItemGroup>
            <Menu.ItemGroup title="Receipt">
              <Menu.Item key="voucher_3"><NavLink exact to="/e/receiptVoucherForm"><i className="las la-caret-square-left" /> <span>Rec Form</span></NavLink></Menu.Item>
              <Menu.Item key="voucher_4"><NavLink exact to="/e/receiptVoucherLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
            </Menu.ItemGroup>
          </SubMenu>
          <SubMenu title={<span><i className="las la-book" /><span>Cheque Book</span></span>}>
            <Menu.Item key="cb_1"><NavLink exact to="/e/checkBookForm"><i className="las la-money-check" /> <span>Cheque Form</span></NavLink></Menu.Item>
            <Menu.Item key="cb_2"><NavLink exact to="/e/checkBookLog"><i className="las la-th-list" /> <span>Log</span></NavLink></Menu.Item>
          </SubMenu>
          <SubMenu title={<span><i className="las la-boxes" /><span>Others</span></span>}>
            <Menu.Item key="others_1"><NavLink exact to="/e/createAccountsList"><i className="las la-clipboard-list" /> <span>Create Account List</span></NavLink></Menu.Item>
            <Menu.Item key="others_2"><NavLink exact to="/e/chartOfAccounts"><i className="las la-address-book" /> <span>Chart of Accounts</span></NavLink></Menu.Item>
            <Menu.Item key="others_3"><NavLink exact to="/e/COAGroups"><i className="las la-object-group" /> <span>COA Groups</span></NavLink></Menu.Item>
            <Menu.Item key="others_4"><NavLink exact to="/e/inventoryAdjustment"><i className="las la-cubes" /> <span>Inventory Adjustment</span></NavLink></Menu.Item>
            <Menu.Item key="others_5"><NavLink exact to="/e/companies"><i className="las la-industry" /> <span>Add Company(s)</span></NavLink></Menu.Item>
            <Menu.Item key="others_6"><NavLink exact to="/e/reporting"><i className="las la-file-invoice" /> <span>Reporting</span></NavLink></Menu.Item>
          </SubMenu>
        </Menu>
      </div>
    );//End return
  }//End render
}//End class

export default connect(StoreGet, StorePost)(NavigationHr);