// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { gql } from '@apollo/client';

export const BUY_NFT_MUTATION = gql`
  mutation BuyNFT($listingId: ID!) {
    buyNFT(listingId: $listingId) {
      success
      listingId
      buyerId
    }
  }
`;
