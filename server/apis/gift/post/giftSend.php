<?php

#Get current user Level and Board details
$uData = getCurrentUserDataForGiftPersonFunc();
if (!$uData) {
    $res = array('status' => true, 'extMsg' => true, 'data' => array('title' => 'Gift has already been sent', 'msg' => 'Please logout and login again.'));
    echo json_encode($res);die();
} //End if condition

#Get user for sent Gift of user current level
$rData = getGiftPersonForCurrentUser();
$rData = $rData['data'];
if (!$rData) {
    $res = dbQuery("UPDATE $general_users_table SET cl_gift_sent_status = 'sent', last_gift_approve_by_gift_person = 'true' WHERE id = '$session_general_user_id'");
    $res['successTitle'] = 'Success';
    $res['successMsg'] = 'Gift has been sent and approved.';
    $res['successNotify'] = true;
    echo json_encode($res);die();
} //End if condition

#Post at gift table
// print_r(array_merge($rData,$uData));die();
$res = gift_send(array_merge($rData,$uData));
if($res['status']){
  $emailReceiverGiftSenderArr = getReceiverArrForEmail($session_user_id);
  $emailReceiverGiftReceiverArr = getReceiverArrForEmail($rData['user_id']);
  // include "gift/post/giftSenderEmailTemplate.php";
  include "gift/post/giftReceiverEmailTemplate.php";
}//End if condition
$res['receiver_data'] = array('id' => $res['id'], 'receiver_id' => $rData['user_id'], 'receiver_name' => $rData['receiver_name'], 'amount' => explode('=>', $uData['dollar'])[($uData['current_level'] - 1)]);
$res['successTitle'] = 'Success';
$res['successMsg'] = 'Gift has been sent successfully';
$res['successNotify'] = true;

echo json_encode($res);