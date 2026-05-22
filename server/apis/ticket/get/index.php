<?php
  
  $whClose = '';
  if($session_general_user_id){$whClose = "WHERE inserted_by = '$session_user_id'";}

  $res = dbQuery("SELECT * FROM $ticket_generation_table $whClose ORDER BY id DESC LIMIT 5");
  foreach($res['data'] as $k => $v){
    $v['status'] = ucfirst($v['status']);
    $v['inserted_date'] = ucfirst(set_date($v['inserted_date'].$v['inserted_time'],true));
    $res['data'][$k] = $v;
  }//End foreach
  echo json_encode($res);
?>