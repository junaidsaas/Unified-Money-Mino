<?php
    $id = $session_general_user_id;
    $data = dbQuery("
        SELECT 
        gu.id,gu.first_name,gu.last_name,gu.contact_number,gu.email,gu.country_ref_id,gu.current_level,gu.payment_method_ref_id,gu.paypal_email,gu.zelle_email_phone,gu.cash_app_code,
        CONCAT(gu2.first_name,' ',gu2.last_name) AS sponsor_name 
        FROM $general_users_table AS gu
        LEFT JOIN $general_users_table AS gu2 ON gu.sponsor_ref_id = gu2.id
        WHERE gu.id = '$id'
    ");    
    $data['data'] = $data['data'][0];
    if(!$data['data']['sponsor_name']){$data['data']['sponsor_name'] = 'Unified';}


    #Get total referral
    $data['others']['total_direct_ref'] = get_total_direct_referral();
    $data['others']['current_level'] = $data['data']['current_level'];
    $data['others']['country_list'] = country_list();
    $data['others']['payment_method_list'] = payment_method_list();
    unset($data['data']['current_level']);

    #Get other data from user table
    $userData = dbQuery("SELECT username,profileImage FROM $users_table WHERE general_user_ref_id = '$id'");
    $userData = $userData['data'][0];
    $data['data'] = array_merge($data['data'],$userData);

    
    if(@$data['data']['profileImage']){
        $data['others']['db_image'] = $domainPath."/uploads/user_profiles/".$data['data']['profileImage'];
    }//End if condition
    unset($data['data']['key']);
    unset($data['data']['profileImage']);

    echo json_encode($data);
?>