<?php

  $id = @$value ? @$value : $session_general_user_id;

  $k = getAllRefTreeListArr($id);
  print_rp($k);
  die();

  // $res = dbQuery("
  //   SELECT gut.id,CONCAT(gut.first_name,' ',gut.last_name) AS name, gut.sponsor_ref_id, gut.sponsor_parent_ref_id,gut.status,
  //   ut.profileImage,ut.username
  //   FROM $general_users_table AS gut
  //   LEFT JOIN $users_table AS ut ON gut.id = ut.general_user_ref_id
  //   WHERE (gut.sponsor_parent_ref_id LIKE '%$id=>%' OR gut.id = '$id') AND gut.status != 'delete'
  //   ORDER BY gut.id ASC
  // ");
  
  // $res = $res['data'];
  // foreach($res as $k => $v){
  //   $v['key'] = $v['id'];
  //   $v['title'] = $v['name'].' ('.$v['username'].')';
  //   $v['profileImage'] = $domainPath.'/uploads/user_profiles/'.$v['profileImage'];
  //   $res[$k] = $v;
  // }//End foreach
  // // print_rp($res);

  // // print_rp($res);die();
  // $arr = array_shift($res);//Get or start with first element of array

  // function setArrChildren($a,$v){
  //   foreach($a as $k => $vi){
  //     if($vi['id'] === $v['sponsor_ref_id']){
  //       $vi['children'][] = $v;
  //       $vi['link'] = true;
  //       $a[$k] = $vi;
  //       break;
  //     }else{
  //       if(isset($vi['children'])){
  //         $vi['children'] = setArrChildren($vi['children'],$v);
  //         $a[$k] = $vi;
  //       }//End if condition
  //     }//End if condition
  //   }//End foreach
  //   return $a;
  // }//End function


  // foreach($res as $k => $v){
  //   // $arr['key'] = $v['id'];
  //   if($v['sponsor_ref_id'] === $id){
  //     $arr['children'][] = $v;
  //   }else{
  //     if(isset($arr['children'])){
  //       $arr['children'] = setArrChildren($arr['children'],$v);
  //     }
  //   }//End foreach
  // }//End foreach

  // // print_rp($arr);
  // // echo "<hr/>";
  // // print_rp($res);
  // echo json_encode(array('status' => true, 'data' => array($arr)));

?>