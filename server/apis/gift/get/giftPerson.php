<?php
  #Get Gift person id from current user data, if available
  $giftPersonId = dbQuery("SELECT cl_gift_receiver_ref_id FROM $general_users_table WHERE id = '$session_general_user_id'");
  $giftPersonId = $giftPersonId['data'][0]['cl_gift_receiver_ref_id'];
  if(isset($giftPersonId) AND $giftPersonId != ''){
    #if it's available then get gift person details
    $res = dbQuery("
      SELECT 
      gu.*,
      ct.name AS country_name,
      bd.name AS board_name,
      CONCAT(gu2.first_name,' ',gu2.last_name) AS sponsor_name,
      ut.username, pt.name AS payment_method
      FROM $general_users_table AS gu 
      INNER JOIN $dropdown_country_list_table AS ct ON gu.country_ref_id = ct.id
      INNER JOIN $dropdown_board_list_table AS bd ON gu.board_options_ref_id = bd.id
      LEFT JOIN $dropdown_payment_method_list_table AS pt ON gu.payment_method_ref_id = pt.id
      INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
      LEFT JOIN $general_users_table AS gu2 ON gu.sponsor_ref_id = gu2.id
      WHERE gu.id = '$giftPersonId'
    ");
    $res['data'] = $res['data'][0];
    // print_rp($res);
  }else{
    $res = getGiftPersonForCurrentUser(true);
  }//End if condition
  // print_rp($res);

  echo  json_encode($res);

?>