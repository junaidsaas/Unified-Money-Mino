<?php
  $res = dbQuery("SELECT sender_ref_id,receiver_ref_id,amount AS value,status,inserted_date FROM $gift_table WHERE sender_ref_id = '$session_general_user_id' OR receiver_ref_id = '$session_general_user_id'");
  $data = $res['data'];

  $arr = array();
  foreach($data as $v){
    $v['year'] = date('M jS Y',strtotime($v['inserted_date']));
    // $v['year'] = $v['inserted_date'];


    if($v['sender_ref_id'] === $session_general_user_id){
      if($v['status'] === 'unapproved'){
        $v['category'] = 'Sent Gift (Unapproved)';
        // $sentApp = $sentApp + (int) $row['value'];
      }else{
        $v['category'] = 'Sent Gift (Approved)';
      }
    }//End if condition

    if($v['receiver_ref_id'] === $session_general_user_id){
      if($v['status'] === 'unapproved'){
        $v['category'] = 'Received Gift (Unapproved)';
      }else{
        $v['category'] = 'Received Gift (Approved)';
      }
    }//End if condition
    $v['value'] = (int) $v['value'];


    unset($v['status']);
    unset($v['sender_ref_id']);
    unset($v['receiver_ref_id']);
    unset($v['inserted_date']);

    // $row['key'] = $i;
    $arr[$v['year'].'=>'.$v['category']] = @$arr[$v['year'].'=>'.$v['category']] + $v['value'];
  }//End while loop

  $p = array();
  foreach($arr as $k => $v){
    $e = explode('=>',$k);
    $p[] = array('year' => $e[0], 'category' => $e[1], 'value' => $v);
  }//End foreach

  $res['data'] = $p;
  echo json_encode($res);
?>