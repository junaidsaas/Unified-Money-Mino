<DataTable 
    className=""
    styleType={1}
    columns={columns}
    //label="This is table label"
    //desc="Some demo desc"
    bulkAction={[
    {'label':'Active', 'value':'Active'},
    {'label':'Unsubscribed', 'value':'Unsubscribed'},
    {'label':'Bounce', 'value':'Bounce'},
    {'label':'Spam', 'value':'Spam'},
    ]}
    //bulkActionLabel="Bulk Action"
    bulkActionHandler={(rows,value) => console.log(rows,value)}
    dataSource={this.state.listArrayActive}
    //dataAPI={"/listSubscribers/get/get_list_name_or_subscriber_data.php?id="+this.props.match.params.list_id}
    rowSelection={this.handleSelectedRows}
    showSizeChanger={this.handleSizeChanger}
    //sizeChangerOptions={[5,7]}
    filter="true"
    //filterCol={["key", "list_name", "dateTime", "totalSubscribers"]}
    //filterLabel="Filter data"
    //filterPlaceholder="dd Filter data"
    //sizeChangeLabel="Recore per page"
    expandedRowRender={record => {
                    return (
                      <div>{record}</div>
                    )//End return
                  }}
    pagination={{
    //size:'small',
    itemDetails : true,
    //itemTotal : true,
    //nextPreviousBtn : true,
    //currentPage : 2,
    //simple : false,
    //showSizeChanger : (this.handleSizeChanger),
    //sizeChangerOptions : ['5','7'],
    //showQuickJumper : false,
    defaultPageSize : 5,
    //showOnSinglePage : true
    }}
/>