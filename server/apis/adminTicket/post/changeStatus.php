<?php
  $post = array('id' => $_GET['id'], 'status' => $_GET['status']);
  $res = dbQuery('post',$post,$ticket_generation_table);
  $res['successMsg'] = 'Ticket has been '.$_GET['statusName'].' successfully';
  $res['successNotify'] = true;
  $res['successNotifyType'] = 'notify';

  echo json_encode($res);
?>