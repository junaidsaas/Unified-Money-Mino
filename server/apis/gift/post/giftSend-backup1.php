<?php

#Get current user Level and Board details
$res = dbQuery("SELECT
  gu.board_options_ref_id,gu.current_level,
  bl.dollar,bl.totalReferralPerLevel,totalLevel
  FROM $general_users_table AS gu
  INNER JOIN $dropdown_board_list_table AS bl ON gu.board_options_ref_id = bl.id
  WHERE gu.id = '$session_general_user_id' AND cl_gift_sent_status = 'pending'
");
$uData = @$res['data'][0]; // print_rp($uData);
if (!$uData) {
    $res = array('status' => true, 'extMsg' => true, 'data' => array('title' => 'Gift has already been sent', 'msg' => 'Please logout and login again.'));
    echo json_encode($res);die();
} //End if condition

#Get user for sent Gift of user current level
$res = dbQuery("
  SELECT gu.id AS receiver_id,CONCAT(gu.first_name,' ',gu.last_name) AS receiver_name,
  ut.id AS user_id
  FROM $general_users_table AS gu
  INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
  WHERE gu.board_options_ref_id = '".$uData['board_options_ref_id']."' AND gu.current_level = '" . $uData['current_level'] . "' AND gu.cl_gift_received_status = 'pending' AND gu.id != '$session_general_user_id' 
  ORDER BY gu.id DESC LIMIT 1
");
// print_r($res);die();
$rData = @$res['data'][0]; // print_rp($rData);
if (!$rData) {
    $res = array('status' => true, 'extMsg' => true, 'data' => array('title' => 'No user available yet!', 'msg' => 'Please generate referral link to send gift and increase your level.'));
    echo json_encode($res);die();
} //End if condition

#Post at gift table
$res = gift_send(array_merge($rData,$uData));
if($res['status']){
  // $emailReceiverGiftSenderArr = getReceiverArrForEmail($session_user_id);
  $emailReceiverGiftReceiverArr = getReceiverArrForEmail($rData['user_id']);
  // include "gift/post/giftSenderEmailTemplate.php";
  include "gift/post/giftReceiverEmailTemplate.php";
}//End if condition
$res['receiver_data'] = array('id' => $res['id'], 'receiver_id' => $rData['user_id'], 'receiver_name' => $rData['receiver_name'], 'amount' => explode('=>', $uData['dollar'])[($uData['current_level'] - 1)]);
$res['successTitle'] = 'Success';
$res['successMsg'] = 'Gift has been sent successfully';
$res['successNotify'] = true;

echo json_encode($res);