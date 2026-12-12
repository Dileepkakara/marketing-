import React from 'react';
import { useLocalSearchParams } from 'expo-router';
import { OperationDetailScreen } from '../../../../components/common/OperationDetailScreen';
export default function VisitOperationDetail(){const {id}=useLocalSearchParams<{id:string}>();return <OperationDetailScreen id={id||''} kind="visit"/>;}
