<?php

  function country_list(){
    global $dropdown_country_list_table;
    $data = dbQuery("SELECT id AS value, name AS label FROM $dropdown_country_list_table");
    return $data['data'];
  }//End function

  function board_list(){
    global $dropdown_board_list_table;
    $data = dbQuery("SELECT id AS value, name AS label FROM $dropdown_board_list_table");
    return $data['data'];
  }//End function

  function payment_method_list(){
    global $dropdown_payment_method_list_table;
    $data = dbQuery("SELECT id AS value, name AS label FROM $dropdown_payment_method_list_table");
    return $data['data'];
  }//End function

  function generate_ref_link(){
    global $clientDomainForLink,$server_date,$server_time;
    $res = $clientDomainForLink.'/'.encrypt_decrypt('encrypt',$_SESSION['user_id'].'=>'.$server_date.' '.$server_time);
    return json_encode(array('status' => true, 'data' => $res));
  }//End function

  function check_ref_link_expiry(){
    global $server_date, $server_time;
    $maxExpiryHour = '1';
    $id = encrypt_decrypt('decrypt',$_POST['id']);
    if(!$id){
      return array('id' => false, 'link_error_title' => 'Invalie Link', 'link_error_msg' => 'Referral link is corrupt or broken');
    }//End if condiion
    $id = explode('=>',$id);

    // $id[1] = '2021-06-01 11:04:49 PM';
    #Get hour from time
    $hour = abs(strtotime($id[1]) - strtotime($server_date.' '.$server_time))/(60*60);
    if($hour > $maxExpiryHour){
      return array('id' => false, 'link_error_title' => 'Invalie Link', 'link_error_msg' => 'Referral link has been expired');
    }//End if condition
    return $id;
    
    // print_r($id);
    // return $res;
  }//End function

//   function array_flatten($array = null, $depth = 1) {
//     $result = [];
//     if (!is_array($array)) $array = func_get_args();
//     foreach ($array as $key => $value) {
//         if (is_array($value) && $depth) {
//             $result = array_merge($result, array_flatten($value, $depth - 1));
//         } else {
//             $result = array_merge($result, [$key => $value]);
//         }
//     }
//     return $result;
// }


  function organizationChartAndTreeView($id = false,$level = 1){
    global $dropdown_board_list_table,$general_users_table,$session_general_user_id;
    $id = $id ? $id : $session_general_user_id;
    $orgChartInListArr = array();
    $data = getRefOrgTreeDiagramArr(false,false,$id);
    $orgChartInListArr[] = $data;
    #Get board details
    $boardData = dbQuery("SELECT totalReferralPerLevel,totalLevel,dollar,reGift FROM $dropdown_board_list_table WHERE id = '".$data['board_options_ref_id']."'");
    $boardData = $boardData['data'][0];
    $totalLevelArr = array();
    $dollar = explode('=>',$boardData['dollar']);
    $reGift = explode('=>',$boardData['reGift']);

    #Get current user level
    $currentLevel = dbQuery("SELECT current_level FROM $general_users_table WHERE id = '$id'");
    $currentLevel = $currentLevel['data'][0]['current_level'];

    #Set Total Level array for Front-End
    for($i = 1; $i <= $boardData['totalLevel']; $i++){
      if((int) $currentLevel > $i){$done = true;}else{$done = false;}
      if($i == 1){$dollar[$i-1] = ($dollar[$i-1] * $boardData['totalReferralPerLevel']);}//First Level dollar x totalReferralPerLevel
      $totalLevelArr[] = array('level' => $i, 'dollar' => $dollar[$i-1], 'reGift' => $reGift[$i-1], 'done' => $done);
    }//End for loop
    
    $limit = ($boardData['totalReferralPerLevel'] * ($level-1)).",2";

    $data['children'] = getRefOrgTreeDiagramArr($id,$limit);
    $orgChartInListArr = array_merge($orgChartInListArr,$data['children']);
    // print_rp($data);
    if($data['board_options_ref_id'] === '1'){
      // $data['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['id']);
      // $data['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['id']);
      // $data['children'][0]['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['children'][0]['id']);
      // $data['children'][0]['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['children'][1]['id']);
      // $data['children'][1]['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['children'][0]['id']);
      // $data['children'][1]['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['children'][1]['id']);
      
      $data['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][0]['children']);

      $data['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][1]['children']);

      $data['children'][0]['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['children'][0]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][0]['children'][0]['children']);

      $data['children'][0]['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['children'][1]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][0]['children'][1]['children']);

      $data['children'][1]['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['children'][0]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][1]['children'][0]['children']);

      $data['children'][1]['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['children'][1]['id']);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][1]['children'][1]['children']);

    }else if($data['board_options_ref_id'] === '2'){
      $data['children'][0]['children'] = getRefOrgTreeDiagramArr(@$data['children'][0]['id'],2);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][0]['children']);

      $data['children'][1]['children'] = getRefOrgTreeDiagramArr(@$data['children'][1]['id'],2);
      $orgChartInListArr = array_merge($orgChartInListArr,$data['children'][1]['children']);
    }//End if condition
    return array('status' => true, 'dataInListArr' => $orgChartInListArr, 'data' => array($data), 'treeData' => array(getAllRefTreeListArr($id)), 'totalLevelArr' => $totalLevelArr, 'currentLevel' => $currentLevel);
  }//End function


  function getLevelInOrgChartOfSponsor(){
        
    global $general_users_table,$dropdown_board_list_table,$session_general_user_id;
    #Get Root Sponsor and total level of linked board
    $res = dbQuery("SELECT
      gu.sponsor_parent_ref_id,bl.totalLevel
      FROM $general_users_table AS gu
      INNER JOIN $dropdown_board_list_table AS bl ON gu.board_options_ref_id = bl.id
      WHERE gu.id = '$session_general_user_id';
    ");
    #Get Root Sponsor id from string array
    $data = $res['data'][0];
    $data['sponsor_parent_ref_id'] = array_values(array_filter(explode('=>',$data['sponsor_parent_ref_id'])));
    $id = $data['sponsor_parent_ref_id'][0];
    
    $currentLevel = 0;
    
    for($i = 1; $i<=$data['totalLevel']; $i++){
      $arr = organizationChartAndTreeView($id,$i);
      foreach($arr['dataInListArr'] as $k => $v){
        if($v['id'] == $id){
          $currentLevel = $i;
          $i = 10;
          break;
        }
      }//End foreach
    }//End for
    return $currentLevel;
  }//End function


  function gift_send($data){
    global $session_general_user_id, $general_users_table, $gift_table, $gift_total_amount_table;
    #Post gift at gift table
    $post = array(
      'sender_ref_id' => $session_general_user_id,
      'receiver_ref_id' => $data['receiver_id'],
      'board_ref_id' => $data['board_options_ref_id'],
      'sent_on_level' => $data['current_level'],
      // 'amount' => explode('=>', $data['dollar'])[($data['current_level'] - 1)], //Get amount of current level
      'amount' => explode('=>', $data['dollar'])[(getLevelInOrgChartOfSponsor() - 1)], //Get amount of current level
      'status' => 'unapproved',
    );
    // print_r($post);die();
    $res = dbQuery('post', $post, $gift_table);
    if($res['status']){
      $gift_table_ref_id = $res['id'];
      #Update status
      $res = dbQuery("
        UPDATE $general_users_table SET cl_gift_sent_status = 'sent', cl_gift_receiver_ref_id = '" . $data['receiver_id'] . "', last_gift_ref_id = '" . $res['id'] . "' WHERE id = '$session_general_user_id';
        UPDATE $general_users_table SET cl_gift_received_status = 'received' WHERE id = '" . $data['receiver_id'] . "';
      ");

      #Update or first Insert Received at 'gift_total_amount_table'
      $dRec = dbQuery("SELECT id,rec_unapproved_amount FROM $gift_total_amount_table WHERE user_ref_id = '".$data['receiver_id']."'");
      $dRec = @$dRec['data'][0];
      if(@$dRec['id']){
        $postArr = array('id' => $dRec['id'], 'rec_unapproved_amount' => ((int) $dRec['rec_unapproved_amount'] + (int) $post['amount']));
      }else{
        $postArr = array('user_ref_id' => $data['receiver_id'], 'rec_unapproved_amount' => $post['amount']);      
      }//End if condition
      $res = dbQuery('post',$postArr,$gift_total_amount_table);

      #Update or first Insert Sent at 'gift_total_amount_table'
      $dSent = dbQuery("SELECT id,sent_unapproved_amount FROM $gift_total_amount_table WHERE user_ref_id = '$session_general_user_id'");
      $dSent = @$dSent['data'][0];
      if(@$dSent['id']){
        $postArr = array('id' => $dSent['id'], 'sent_unapproved_amount' => ((int) $dSent['sent_unapproved_amount'] + (int) $post['amount']));
      }else{
        $postArr = array('user_ref_id' => $session_general_user_id, 'sent_unapproved_amount' => $post['amount']);      
      }//End if condition
      $res = dbQuery('post',$postArr,$gift_total_amount_table);
    }//End if condition

    $res['data'] = $res['data'] = get_amounts();
    $res['id'] = @$gift_table_ref_id;
    return $res;
  }//End function


  function gift_approved($gift_ref_ids){
    global $session_general_user_id, $general_users_table, $gift_table, $gift_total_amount_table;
    #Update status at gift table
    $res = dbQuery("UPDATE $gift_table SET status = 'approved' WHERE id IN($gift_ref_ids) AND receiver_ref_id = '$session_general_user_id'");
    if($res['status']){
      #Get total amount gift table 
      $data = dbQuery("SELECT amount,sender_ref_id FROM $gift_table WHERE id IN ($gift_ref_ids) AND receiver_ref_id = '$session_general_user_id'");
      $data = $data['data'];
      $amount = 0;
      $senderIds = array();
      foreach($data as $v){$amount = ((int) $amount + (int) $v['amount']); $senderIds[] = $v['sender_ref_id'];}//End foreach

      #Update sender that gift has been approved
      $senderIds = array_unique($senderIds);
      $res = dbQuery("UPDATE $general_users_table SET last_gift_approve_by_gift_person = 'true' WHERE id IN(".implode(',',$senderIds).")");
  
      #Update received total
      $dataR = dbQuery("SELECT id,rec_unapproved_amount,rec_approved_amount FROM $gift_total_amount_table WHERE user_ref_id = '$session_general_user_id'");
      $dataR = $dataR['data'][0];
      $postArr = array('id' => $dataR['id'], 'rec_unapproved_amount' => ((int) $dataR['rec_unapproved_amount'] - $amount), 'rec_approved_amount' => ((int) $dataR['rec_approved_amount'] + $amount));
      $res = dbQuery('post',$postArr,$gift_total_amount_table);
      #Update sender sent total
      $sd = dbQuery("SELECT id,user_ref_id,sent_unapproved_amount,sent_approved_amount FROM $gift_total_amount_table WHERE user_ref_id IN (".implode(',',$senderIds).")");
      $sd = $sd['data'];
    
      foreach($sd as $v){
        $sua = $v['sent_unapproved_amount'];
        $saa = $v['sent_approved_amount'];
        foreach($data as $l){
          if($v['user_ref_id'] === $l['sender_ref_id']){
            $sua = ((int) $sua - (int) $l['amount']);
            $saa = ((int) $saa + (int) $l['amount']);
          }//End if condition
        }//End foreach

        $postArr = array('id' => $v['id'], 'sent_unapproved_amount' => $sua, 'sent_approved_amount' => $saa);
        // print_r($postArr);
        dbQuery('post',$postArr,$gift_total_amount_table);
      }//End foreach

    }//End if condition
    $res['data'] = get_amounts();
    return $res;
  }//End function

  function get_amounts($id = false){
    global $session_general_user_id, $gift_total_amount_table;
    $id = $id ? $id : $session_general_user_id;
    $res = dbQuery("
      SELECT 
      IF(rec_unapproved_amount IS NULL OR rec_unapproved_amount = '', '0', rec_unapproved_amount) AS rua,
      IF(rec_approved_amount IS NULL OR rec_approved_amount = '', '0', rec_approved_amount) AS raa,
      IF(sent_unapproved_amount IS NULL OR sent_unapproved_amount = '', '0', sent_unapproved_amount) AS sua,
      IF(sent_approved_amount IS NULL OR sent_approved_amount = '', '0', sent_approved_amount) AS saa
      FROM $gift_total_amount_table WHERE user_ref_id = '$id'");
    return @$res['data'][0] ? $res['data'][0] : array('rua' => 0, 'raa' => 0, 'sua' => 0, 'saa' => 0);
  }//End function

  function update_sponsor_level($sponsor_ref_id){
    global $general_users_table, $dropdown_board_list_table, $companyDetails, $companyWebSite, $productName, $emailImagePath, $emailHeader,$emailFooter;
    #Get sponsor and board data
    $data = dbQuery("
      SELECT 
      gu.email,CONCAT(gu.first_name,' ',gu.last_name) AS name,
      gu.board_options_ref_id,gu.current_level,
      bt.totalReferralPerLevel,bt.totalLevel
      FROM $general_users_table AS gu 
      INNER JOIN $dropdown_board_list_table AS bt ON gu.board_options_ref_id = bt.id
      WHERE gu.id = '$sponsor_ref_id'
    ");
    $data = @$data['data'][0];
    // print_rp($data);
    #Check if current level is less then total board level the process farther, otherwise skip
    if($data AND $data['current_level'] < $data['totalLevel']){
      #Get new Level
      $refCount = dbQuery("SELECT id FROM $general_users_table WHERE sponsor_ref_id = '$sponsor_ref_id' AND COALESCE(ref_count_level,'') != 'true'");
      // print_rp($refCount);
      $refIds = array();
      foreach($refCount['data'] as $v){$refIds[] = $v['id'];}
      $totalRef = sizeof($refCount['data']);
      $totalRef = $totalRef / $data['totalReferralPerLevel'];
      $newLevel = explode('.',$totalRef)[0];
      $newLevel = ($newLevel + $data['current_level']); 
      #Check if newLevel is less then total board level
      if(($newLevel <= $data['totalLevel']) AND ($newLevel != $data['current_level'])){
        $othCol = ",cl_gift_sent_status = 'pending', cl_gift_received_status = 'pending', cl_gift_receiver_ref_id = '', last_gift_ref_id = '', last_gift_approve_by_gift_person = '', rec_btn_toggle_at_bar = ''";
        $levelUpdate = dbQuery("UPDATE $general_users_table SET current_level = '$newLevel' $othCol  WHERE id = '$sponsor_ref_id'");
        dbQuery("UPDATE $general_users_table SET ref_count_level = 'true' WHERE id IN (".implode(',',$refIds).")");
      
        #Send email on complete level
        if($levelUpdate['status']){
          require_once('../plugins/PHPMailer_v5.1/class.phpmailer.php'); //library added in download source
          $receiverArr = array(array('email' => $data['email'], 'name' => $data['name']));
          include "login/post/completeLevelTemplate.php";
          $content = array(
            'subject' => 'Congratulations, your Level '.($data['current_level']+1).' has been completed',
            'body' => $emailMsg,
            'plaintext' => 'This is the plain text version of the email content'
          );
          $res = emailPHPMailer($companyDetails['emailSender']['notify'],$receiverArr,$content);
          // print_r($res);
        }//End if condition
      
      
      }else{
        // print_rp(sizeof($refCount['data']));
        $reminder = sizeof($refCount['data']) % $data['totalReferralPerLevel'];
        if($reminder > 0){
          array_splice($refIds,sizeof($refIds)-$reminder,$reminder);
          dbQuery("UPDATE $general_users_table SET ref_count_level = 'true' WHERE id IN (".implode(',',$refIds).")");
        }//End if condition
      }//End if condition
    }//End if condition
  }//End function

  function get_total_direct_referral($general_user_id = false){
    global $general_users_table, $session_general_user_id;
    $general_user_id = $general_user_id ? $general_user_id : $session_general_user_id;
    $directRef = dbQuery("SELECT COUNT(id) AS totalRef FROM $general_users_table WHERE sponsor_ref_id = '$general_user_id'");
    return @$directRef['data'][0]['totalRef'];
  }//End function

  function get_user_data_by_general_user_id($col = '*',$general_user_id = false){
    global $session_general_user_id, $users_table;
    $general_user_id = $general_user_id ? $general_user_id : $session_general_user_id;
    $d = dbQuery("SELECT $col FROM $users_table WHERE general_user_ref_id = $general_user_id");
    return $d['data'][0];
  }//End function

  function get_user_status_id_by_status_name($statusName){
    global $users_status_table;
    $d = dbQuery("SELECT id FROM $users_status_table WHERE status = '$statusName'");
    return $d['data'][0]['id'];
  }//End function

  function getRefOrgTreeDiagramArr($sponsor_ref_id,$limit = 2, $user_id = false){
    global $general_users_table, $users_table, $domainPath;
    $query = "
      SELECT gut.id,CONCAT(gut.first_name,' ',gut.last_name) AS name, gut.sponsor_ref_id, gut.sponsor_parent_ref_id,gut.status,gut.board_options_ref_id,
      ut.profileImage,ut.username
      FROM $general_users_table AS gut
      LEFT JOIN $users_table AS ut ON gut.id = ut.general_user_ref_id
      WHERE 
    ";
    if($user_id){
      #Get main user data
      $res = dbQuery($query." gut.id = '$user_id'");
      $res = $res['data'][0];
      $res['profileImage'] = $res['profileImage'] ? $domainPath.'/uploads/user_profiles/'.$res['profileImage'] : '';
      $res['title'] = $res['name'].' ('.$res['username'].')';
      $res['main'] = 'true';
      $res['key'] = '0';        
    }else{
    
      // $res = dbQuery($query." gut.sponsor_parent_ref_id LIKE '%$sponsor_ref_id=>%' ORDER BY gut.id ASC LIMIT $limit");
      $sponsor_ref_id = $sponsor_ref_id ? $sponsor_ref_id : 'false';
      $res = dbQuery($query." gut.sponsor_ref_id = '$sponsor_ref_id' AND gut.status != 'delete' ORDER BY gut.id ASC LIMIT $limit");
      $res = $res['data'];

      $limit = explode(',',$limit);
      $limit = @$limit[1] ? $limit[1] : $limit[0];

      for($i = 0; $i < $limit;$i++){
        $res[$i]['key'] = @$res[$i]['id'];
        $res[$i]['title'] = @$res[$i]['name'] ? @$res[$i]['name'].' ('.@$res[$i]['username'].')' : '';
        $res[$i]['profileImage'] = @$res[$i]['profileImage'] ? $domainPath.'/uploads/user_profiles/'.@$res[$i]['profileImage'] : '';
        if(@!$res[$i]['id']){
          @$res[$i]['id'] = rand().'false';
          @$res[$i]['status'] = 'vacant';
        }
      }//End foreach
    }//End if condition
    return $res;
  }//End function


  function getAllRefTreeListArr($id){
    global $general_users_table, $users_table, $domainPath;
    $res = dbQuery("
      SELECT gut.id,CONCAT(gut.first_name,' ',gut.last_name) AS name, gut.sponsor_ref_id, gut.sponsor_parent_ref_id,gut.status,
      ut.profileImage,ut.username
      FROM $general_users_table AS gut
      LEFT JOIN $users_table AS ut ON gut.id = ut.general_user_ref_id
      WHERE (gut.sponsor_parent_ref_id LIKE '%$id=>%' OR gut.id = '$id') AND gut.status != 'delete'
      ORDER BY gut.id ASC
    ");
    
    $res = $res['data'];
    foreach($res as $k => $v){
      $v['key'] = $v['id'];
      $v['title'] = $v['name'].' ('.$v['username'].')';
      $v['profileImage'] = $domainPath.'/uploads/user_profiles/'.$v['profileImage'];
      $res[$k] = $v;
    }//End foreach
    // print_rp($res);
  
    // print_rp($res);die();
    $arr = array_shift($res);//Get or start with first element of array
  
    foreach($res as $k => $v){
      // $arr['key'] = $v['id'];
      if($v['sponsor_ref_id'] === $id){
        $arr['children'][] = $v;
      }else{
        if(isset($arr['children'])){
          $arr['children'] = setArrChildren($arr['children'],$v);
        }
      }//End foreach
    }//End foreach
    return $arr;
  }//End function

  function setArrChildren($a,$v){
    foreach($a as $k => $vi){
      if($vi['id'] === $v['sponsor_ref_id']){
        $vi['children'][] = $v;
        $vi['link'] = true;
        $a[$k] = $vi;
        break;
      }else{
        if(isset($vi['children'])){
          $vi['children'] = setArrChildren($vi['children'],$v);
          $a[$k] = $vi;
        }//End if condition
      }//End if condition
    }//End foreach
    return $a;
  }//End function

  function getReceiverArrForEmail($id,$generalUser = false){
    global $users_table;
    $query = "SELECT CONCAT(first_name,' ',last_name) AS full_name, email FROM $users_table WHERE";
    if($generalUser){
      $query .= " general_user_ref_id = '$id'";
    }else{
      $query .= " id = '$id'";
    }//End if condition
    $res = dbQuery($query);
    // print_r($res);
    $res = $res['data'][0];
    return array(array('email' => $res['email'], 'name' => $res['full_name']));
  }//End function

  function currentMonthGiftAmount($last = false){
    global $gift_table, $server_date;
    $arr = array();
    if($last){
      $firstDay = date('Y-m-01',strtotime('last month'));
      $lastDay = date('Y-m-t',strtotime('last month'));
      $arr['month'] = date('F, Y',strtotime('last month'));
    }else{
      $firstDay = date('Y-m-01',strtotime($server_date));
      $lastDay  = date('Y-m-t',strtotime($server_date));
      $arr['month'] = date('F, Y',strtotime($server_date));
    }//End if condition
    $res = dbQuery("SELECT id,status,amount FROM $gift_table WHERE DATE(inserted_date) BETWEEN '$firstDay' AND '$lastDay'");
    $all = array();
    foreach($res['data'] as $k => $v){
      $arr[$v['status']][] = (int) $v['amount'];
      $all[] = (int) $v['amount'];
    }//End foreach
    $arr['sua'] = @$arr['unapproved'] ? @array_sum($arr['unapproved']) : 0;
    $arr['saa'] = @$arr['approved'] ? @array_sum($arr['approved']) : 0;
    $arr['total'] = sizeof($all) > 0 ? @array_sum($all) : 0;
    $res = array('status' => true, 'data' => $arr);
    return $res;
  }//End function

  function getCurrentUserDataForGiftPersonFunc(){
    global $general_users_table,$dropdown_board_list_table,$session_general_user_id;
    $res = dbQuery("SELECT
      gu.board_options_ref_id,gu.current_level,
      bl.dollar,bl.totalReferralPerLevel,bl.totalLevel,bl.treeChartLayerCount
      FROM $general_users_table AS gu
      INNER JOIN $dropdown_board_list_table AS bl ON gu.board_options_ref_id = bl.id
      WHERE gu.id = '$session_general_user_id' AND cl_gift_sent_status = 'pending'
    ");
    return @$res['data'][0];
    // $uData = @$res['data'][0]; // print_rp($uData);
  }//End function

  function setSponsorParentRefIdsArr(){
    global $general_users_table,$session_general_user_id;
    $res = dbQuery("SELECT sponsor_parent_ref_id FROM $general_users_table WHERE id = '$session_general_user_id'");
    $sponsor_parent_ref_id = explode('=>',$res['data'][0]['sponsor_parent_ref_id']);
    return array_values(array_filter($sponsor_parent_ref_id));
  }//End function

  function getGiftPersonForCurrentUser($detail = false){
    global $session_general_user_id,$general_users_table,$dropdown_country_list_table,$dropdown_board_list_table,$dropdown_payment_method_list_table,$users_table;
    $uData = @getCurrentUserDataForGiftPersonFunc();
    $sponsor_parent_ref_id = setSponsorParentRefIdsArr();
    if(sizeof($sponsor_parent_ref_id) == @$uData['treeChartLayerCount']){
      $gpId = @$sponsor_parent_ref_id[0];
      if($detail){
        $colAndFrom = "
          gu.*,
          ct.name AS country_name,
          bd.name AS board_name,
          CONCAT(gu2.first_name,' ',gu2.last_name) AS sponsor_name,
          ut.username, pt.name AS payment_method
          FROM $general_users_table AS gu
          INNER JOIN $dropdown_country_list_table AS ct ON gu.country_ref_id = ct.id
          INNER JOIN $dropdown_board_list_table AS bd ON gu.board_options_ref_id = bd.id
          LEFT JOIN $dropdown_payment_method_list_table AS pt ON gu.payment_method_ref_id = pt.id
          LEFT JOIN $general_users_table AS gu2 ON gu.sponsor_ref_id = gu2.id
          INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id";
      }else{
        $colAndFrom = "
          gu.id AS receiver_id,CONCAT(gu.first_name,' ',gu.last_name) AS receiver_name,current_level,
          ut.id AS user_id
          FROM $general_users_table AS gu
          INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id";
      }//End if condition
      $res = dbQuery("SELECT $colAndFrom WHERE gu.id = '$gpId'");
      $res['data'] = @$res['data'][0];
      if(@$res['data']['status']){$res['data']['status'] = ucwords(str_replace('_',' ',$res['data']['status']));}
      #If current level is not 1 then skip gift person ()
      if(@$uData['current_level'] != '1'){$res['data'] = '';}
      return $res;
    }else{
      return array('status' => true, 'data' => '');
    }//End if condition
  }//End function

  function userData($col = false){
    global $session_general_user_id,$general_users_table;
    if(!$col){$col = '*';}
    $res = dbQuery("SELECT $col FROM $general_users_table WHERE id = '$session_general_user_id'");
    return $res['data'][0];
  }//End function

  function createCronJobsOnRegistration($userId,$generalUserId){
    global $domainPath, $users_table,$general_users_table, $server_date, $server_time;
    $countArr = array('+10 minutes', '+6 hour', '+12 hour','+18 hour','+24 hour');
    $currentDateTime = $server_date.','.$server_time;
    $cronIds = array();
    foreach($countArr as $k => $v){
      $dateTime = date('d-m-y,h:i:a',strtotime($v,strtotime($currentDateTime)));
      $dateTime = explode(',',$dateTime);
      $date = explode('-',$dateTime[0]);
      $time = explode(':',$dateTime[1]);
      $scheduleDateTime = array(
        'date' => array('day' => $date[0],'month' => $date[1],'year' => $date[2]),
        'time' => array('hour' => $time[0],'min' => $time[1],'ampm' => $time[2],'timeZone' => 'Asia/Karachi')
      );
      $scheduleDateTime = http_build_query($scheduleDateTime);
      $cronJob = create_cron_job($scheduleDateTime, $domainPath."/apis/index.php/login/get/checkSendGiftAfterRegistrationCronJob/se/ig/da/true/userId/".$userId."/generalUserId/".$generalUserId."/regDateTime/".$currentDateTime."/cronJobDateTime/".$v."/cronJobCount/".$k."/app_no_session/true");
      if($cronJob['status']){
        $cronIds[] = $cronJob['data']['linekey'];
      }//End if condition
    }//End foreach
    return dbQuery("UPDATE $users_table SET cronJob_id = '".implode(',',$cronIds)."' WHERE id = '$userId'");
  }//End function


?>