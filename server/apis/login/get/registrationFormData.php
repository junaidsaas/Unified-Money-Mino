<?php

if (!isset($_POST)) {die();}

$res = array('status' => true, 'data' => array());
if ($_POST['id']) {
    $id = check_ref_link_expiry($_POST['id']);
    if (!@$id[0]) {
        #Add error msgs (returned from 'check_ref_link_expiry' function)
        $res['data'] = $id;
        echo json_encode($res);die();
    } //End if condition
    $id = $id[0];
    $sData = dbQuery("SELECT id,CONCAT(first_name,' ',last_name) AS name, general_user_ref_id FROM $users_table WHERE id = $id");
    $res['data']['sponsor_data'] = $sData['data'][0];

    $sd = dbQuery("SELECT sponsor_parent_ref_id, board_options_ref_id FROM $general_users_table WHERE id = '" . $res['data']['sponsor_data']['general_user_ref_id'] . "'");
    $sd = $sd['data'][0];
    $res['data']['sponsor_data']['parent_id'] = $sd['sponsor_parent_ref_id'] ? $sd['sponsor_parent_ref_id'] : $res['data']['sponsor_data']['general_user_ref_id'];
    $res['data']['sponsor_data']['parent_board'] = $sd['board_options_ref_id'] ? $sd['board_options_ref_id'] : '';
    // print_r($sData);
} //End if condition

$res['data']['country_list'] = country_list();
$res['data']['board_list'] = board_list();
$res['data']['no_sponsor'] = 'Unified';
$res['data']['payment_method_list'] = payment_method_list();
// $res['data']['info'] = array('cashAppCode' => '$tmack4257', 'paypalEmail' => 'wegotumm@gmail.com');

echo json_encode($res);
