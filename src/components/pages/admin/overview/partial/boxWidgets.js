import React, { Component } from 'react';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

class BoxWidget extends Component {
  render() {
    const pr = this.props;
    return (
      <div className={`box ${pr.gradientClass}`}>
        <div className={pr.glassClass ? pr.glassClass : ''}>
          <span className="label">{pr.label}</span>
          <span className="amount">{pr.amount}</span>
          {pr.arrow && (pr.arrow === 'down' ? <ArrowDownOutlined /> : <ArrowUpOutlined />)}
          <span className="sub_label">{pr.subLabel}</span>
        </div>
      </div>
    );
  }
}

export default BoxWidget;