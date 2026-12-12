// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { QueryHookOptions } from '@apollo/client';
import {
  GetListingsQuery,
  GetListingsQueryVariables,
  useGetListingsQuery as useGetListingsQueryGenerated,
} from './generated';

export function useListingsQuery(
  options?: QueryHookOptions<GetListingsQuery, GetListingsQueryVariables>,
) {
  return useGetListingsQueryGenerated(options);
}
