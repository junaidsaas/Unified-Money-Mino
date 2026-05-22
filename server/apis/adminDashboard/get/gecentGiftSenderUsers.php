<?php

  $res = dbQuery("
    SELECT gt.id,CONCAT(ut.first_name,' ',ut.last_name,' (Level ',gt.sent_on_level,') - $',gt.amount) AS name,gt.inserted_date,gt.inserted_time,
    bt.name AS board_name,
    ut.profileImage
    FROM $gift_table AS gt
    INNER JOIN $dropdown_board_list_table AS bt ON gt.board_ref_id = bt.id
    LEFT JOIN $users_table AS ut ON gt.id = ut.general_user_ref_id
    ORDER BY gt.id DESC LIMIT 4
  ");

  foreach($res['data'] as $k => $v){
    $v['name'] = str_replace('  ',' ',$v['name']);
    $v['profileImage'] = $v['profileImage'] ? $domainPath."/uploads/user_profiles/".$v['profileImage'] : '';
    $v['sent_date'] = date('M jS Y',strtotime($v['inserted_date']));
    $res['data'][$k] = $v;
  }//End foreach

  // print_rp($res);
  echo json_encode($res);
  
?>