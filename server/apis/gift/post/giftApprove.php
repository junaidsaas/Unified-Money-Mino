<?php

$res = gift_approved($value);
if($res['status']){
  $senderId = dbQuery("SELECT sender_ref_id FROM $gift_table WHERE id = '$value'");
  $senderId = $senderId['data'][0]['sender_ref_id'];
  $receiverArrSender = getReceiverArrForEmail($senderId, true);
  $currentUser = getReceiverArrForEmail($session_user_id);
  include "gift/post/giftApproveEmailTemplate.php";
}//End if condition
$res['statusName'] = 'approved';
$res['successTitle'] = 'Success';
$res['successMsg'] = 'Gift has been approved successfully';
$res['successNotify'] = true;
$res['successNotifyType'] = 'notify';
echo json_encode($res);
