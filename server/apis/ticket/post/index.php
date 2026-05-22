<?php
if (!isset($_POST)) {die();}
$_POST['ref_number'] = randNumber(6);
$_POST['status'] = 'open';
//print_rp($_POST);
$res = dbQuery('post', $_POST, $ticket_generation_table);
if ($res['status']) {
  $receiverArr = getReceiverArrForEmail($session_user_id);
  include "ticket/post/ticketEmailTemplate.php";
} //End if condition
$res['ref_number'] = $_POST['ref_number'];
$res['successNotify'] = true;
$res['successNotifyType'] = 'notify';
$res['successTitle'] = 'Ticket # ' . $_POST['ref_number'];
$res['successMsg'] = 'Ticket has been generated successfully';
echo json_encode($res);
