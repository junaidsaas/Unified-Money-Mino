<?php
if (!isset($_POST)) {die();}
// print_r($_POST);
$res = login_with_session($_POST, "first_name,last_name,email,contact_number,profileImage,role AS kc");

if ($res['status'] and !$res['unverified'] and $res['approve']) {
    $data = $res['data'];
    $role_id = $data['kc'];
    $resPer = dbQuery("SELECT role,permission_ref_ids AS pc FROM $users_role_table WHERE id = '$role_id'");
    $res['data'] = array_merge($data, $resPer['data'][0]);

    #Get gift sent status if it's a general user
    if (isset($data['general_user_ref_id']) and $data['general_user_ref_id'] !== '') {
        $giftStatus = dbQuery("
            SELECT
            gu.cl_gift_sent_status,gu.current_level, gu.last_gift_approve_by_gift_person,gu.rec_btn_toggle_at_bar, bd.name AS board_name
            FROM $general_users_table AS gu
            INNER JOIN $dropdown_board_list_table AS bd ON gu.board_options_ref_id = bd.id
            WHERE gu.id = '" . $data['general_user_ref_id'] . "'
        ");
        $giftStatus = $giftStatus['data'][0];
        $res['data']['cl_gift_sent_status'] = $giftStatus['cl_gift_sent_status'];
        $res['data']['current_level'] = $giftStatus['current_level'];
        $res['data']['last_gift_approve_by_gift_person'] = $giftStatus['last_gift_approve_by_gift_person'];
        $res['data']['rec_btn_toggle_at_bar'] = $giftStatus['rec_btn_toggle_at_bar'];
        $res['data']['board_name'] = $giftStatus['board_name'];
        $res['data']['amounts'] = get_amounts($data['general_user_ref_id']);
        $res['data']['infoBar'] = array(
            'paypalText' => 'Send Pure Gift to UMM Paypal', 
            'paypalEmail' => 'wegotumm@gmail.com',
            'cashAppText' => 'Send Pure Gift to UMM Cash App', 
            'cashAppCode' => '$tmack4257'
        );
    } else {
        #Get Board list
        $board = dbQuery("SELECT * FROM $dropdown_board_list_table");
        $res['data']['board_list'] = $board['data'];

        $res['data']['amounts'] = '';
        $res['data']['cl_gift_sent_status'] = '';

        $currentMonthGiftAmount = currentMonthGiftAmount();
        $res['data']['adminAmountsCurrent'] = $currentMonthGiftAmount['data'];

        // $currentMonthGiftAmount = currentMonthGiftAmount(true);
        // $res['data']['adminAmountsLast'] = $currentMonthGiftAmount['data'];
    } //End if condition

    //$value = $data['id']; #$value is id variable in getJSON.php
    // include './settingJSON/get/getJSON.php';
    // $res['data']['st'] = $settingJSON;
    // $res['data']['st']['dst'] = $devSettingJSON;

} //End if condition
// print_r($res);
echo json_encode($res);
