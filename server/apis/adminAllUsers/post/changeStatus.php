<?php

$newStatus = $_GET['status'];
$newStatusName = $_GET['statusName'];
$generalUserId = $_GET['id'];

#Getting user id and new status id
$userId = get_user_data_by_general_user_id('id',$generalUserId);
$userId = $userId['id'];
$userStatusId = get_user_status_id_by_status_name($newStatusName);


$res = dbQuery("
  UPDATE $general_users_table SET status = '$newStatus' WHERE id = '$generalUserId';
  UPDATE $users_table SET status = '$userStatusId' WHERE id = '$userId';
");

$res['successTitle'] = 'Success';
$res['successMsg'] = 'Status has been changed successfully';
$res['successNotify'] = true;
$res['successNotifyType'] = 'notify';
echo json_encode($res);
