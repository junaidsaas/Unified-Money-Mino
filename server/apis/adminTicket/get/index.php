<?php

  $res = dbQuery("SELECT id,ref_number,subject,status,inserted_date,inserted_time,updated_date,updated_time FROM $ticket_generation_table ORDER BY id DESC");
  foreach($res['data'] as $k => $v){
    $v['status'] = ucfirst($v['status']);
    if($v['status'] === 'Question' OR $v['status'] == 'Open'){
      $v['status'] = 'Question';
      $v['btnClass'] = 'open';
    }else if($v['status'] == 'Answered'){
      $v['status'] = 'Replied';
      $v['btnClass'] = 'answered';
    }else{
      $v['btnClass'] = 'closed';
    }//End if condition
    
    $v['last_updated'] = $v['updated_date'] ? date('M jS Y',strtotime($v['updated_date'])).', '.$v['updated_time'] : date('M jS Y',strtotime($v['inserted_date'])).', '.$v['inserted_time'];
    $res['data'][$k] = $v;
  }//End foreach

  $res['statusList'] = array(
    array('name' => 'all', 'value' => 'All', 'icon' => 'las la-list-ul'),
    array('name' => 'Question', 'value' => 'Question', 'icon' => 'las la-exclamation-circle'),
    array('name' => 'Replied', 'value' => 'Replied', 'icon' => 'las la-check-circle'),
    array('name' => 'Closed', 'value' => 'Closed', 'icon' => 'las la-times-circle'),
  );

  echo json_encode($res);
  
?>