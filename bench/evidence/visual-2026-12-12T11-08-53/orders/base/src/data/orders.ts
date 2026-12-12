export type OrderStatus = '결제완료' | '배송준비' | '배송중' | '배송완료' | '취소';

export type Order = {
  id: string;
  customer: string;
  status: OrderStatus;
  amount: number;
  orderedAt: string;
};

export const orders: Order[] = [
  {
    "id": "ORD-1001",
    "customer": "김민지",
    "status": "결제완료",
    "amount": 12000,
    "orderedAt": "2026-11-01T09:00:00+09:00"
  },
  {
    "id": "ORD-1002",
    "customer": "윤서연",
    "status": "배송완료",
    "amount": 251000,
    "orderedAt": "2026-11-14T10:17:00+09:00"
  },
  {
    "id": "ORD-1003",
    "customer": "권나연",
    "status": "배송준비",
    "amount": 490000,
    "orderedAt": "2026-11-27T11:34:00+09:00"
  },
  {
    "id": "ORD-1004",
    "customer": "이서준",
    "status": "취소",
    "amount": 249000,
    "orderedAt": "2026-11-12T12:51:00+09:00"
  },
  {
    "id": "ORD-1005",
    "customer": "장시우",
    "status": "배송중",
    "amount": 488000,
    "orderedAt": "2026-11-25T13:08:00+09:00"
  },
  {
    "id": "ORD-1006",
    "customer": "황태윤",
    "status": "결제완료",
    "amount": 247000,
    "orderedAt": "2026-11-10T14:25:00+09:00"
  },
  {
    "id": "ORD-1007",
    "customer": "박지호",
    "status": "배송완료",
    "amount": 486000,
    "orderedAt": "2026-11-23T15:42:00+09:00"
  },
  {
    "id": "ORD-1008",
    "customer": "임지안",
    "status": "배송준비",
    "amount": 245000,
    "orderedAt": "2026-11-08T16:59:00+09:00"
  },
  {
    "id": "ORD-1009",
    "customer": "김민지",
    "status": "취소",
    "amount": 484000,
    "orderedAt": "2026-11-21T17:16:00+09:00"
  },
  {
    "id": "ORD-1010",
    "customer": "최수아",
    "status": "배송중",
    "amount": 243000,
    "orderedAt": "2026-11-06T18:33:00+09:00"
  },
  {
    "id": "ORD-1011",
    "customer": "한유나",
    "status": "결제완료",
    "amount": 482000,
    "orderedAt": "2026-11-19T19:50:00+09:00"
  },
  {
    "id": "ORD-1012",
    "customer": "안지후",
    "status": "배송완료",
    "amount": 241000,
    "orderedAt": "2026-11-04T20:07:00+09:00"
  },
  {
    "id": "ORD-1013",
    "customer": "정하준",
    "status": "배송준비",
    "amount": 480000,
    "orderedAt": "2026-11-17T09:24:00+09:00"
  },
  {
    "id": "ORD-1014",
    "customer": "오건우",
    "status": "취소",
    "amount": 239000,
    "orderedAt": "2026-11-02T10:41:00+09:00"
  },
  {
    "id": "ORD-1015",
    "customer": "송하은",
    "status": "배송중",
    "amount": 478000,
    "orderedAt": "2026-11-15T11:58:00+09:00"
  },
  {
    "id": "ORD-1016",
    "customer": "강예린",
    "status": "결제완료",
    "amount": 237000,
    "orderedAt": "2026-11-28T12:15:00+09:00"
  },
  {
    "id": "ORD-1017",
    "customer": "탁서윤",
    "status": "배송완료",
    "amount": 476000,
    "orderedAt": "2026-11-13T13:32:00+09:00"
  },
  {
    "id": "ORD-1018",
    "customer": "전우진",
    "status": "배송준비",
    "amount": 235000,
    "orderedAt": "2026-11-26T14:49:00+09:00"
  },
  {
    "id": "ORD-1019",
    "customer": "조도윤",
    "status": "취소",
    "amount": 474000,
    "orderedAt": "2026-11-11T15:06:00+09:00"
  },
  {
    "id": "ORD-1020",
    "customer": "신준혁",
    "status": "배송중",
    "amount": 233000,
    "orderedAt": "2026-11-24T16:23:00+09:00"
  },
  {
    "id": "ORD-1021",
    "customer": "김민지",
    "status": "결제완료",
    "amount": 472000,
    "orderedAt": "2026-11-09T17:40:00+09:00"
  },
  {
    "id": "ORD-1022",
    "customer": "윤서연",
    "status": "배송완료",
    "amount": 231000,
    "orderedAt": "2026-11-22T18:57:00+09:00"
  },
  {
    "id": "ORD-1023",
    "customer": "권나연",
    "status": "배송준비",
    "amount": 470000,
    "orderedAt": "2026-11-07T19:14:00+09:00"
  },
  {
    "id": "ORD-1024",
    "customer": "이서준",
    "status": "취소",
    "amount": 229000,
    "orderedAt": "2026-11-20T20:31:00+09:00"
  },
  {
    "id": "ORD-1025",
    "customer": "장시우",
    "status": "배송중",
    "amount": 468000,
    "orderedAt": "2026-11-05T09:48:00+09:00"
  },
  {
    "id": "ORD-1026",
    "customer": "황태윤",
    "status": "결제완료",
    "amount": 227000,
    "orderedAt": "2026-11-18T10:05:00+09:00"
  },
  {
    "id": "ORD-1027",
    "customer": "박지호",
    "status": "배송완료",
    "amount": 466000,
    "orderedAt": "2026-11-03T11:22:00+09:00"
  },
  {
    "id": "ORD-1028",
    "customer": "임지안",
    "status": "배송준비",
    "amount": 225000,
    "orderedAt": "2026-11-16T12:39:00+09:00"
  },
  {
    "id": "ORD-1029",
    "customer": "김민지",
    "status": "취소",
    "amount": 464000,
    "orderedAt": "2026-11-01T13:56:00+09:00"
  },
  {
    "id": "ORD-1030",
    "customer": "최수아",
    "status": "배송중",
    "amount": 223000,
    "orderedAt": "2026-11-14T14:13:00+09:00"
  },
  {
    "id": "ORD-1031",
    "customer": "한유나",
    "status": "결제완료",
    "amount": 462000,
    "orderedAt": "2026-11-27T15:30:00+09:00"
  },
  {
    "id": "ORD-1032",
    "customer": "안지후",
    "status": "배송완료",
    "amount": 221000,
    "orderedAt": "2026-11-12T16:47:00+09:00"
  },
  {
    "id": "ORD-1033",
    "customer": "정하준",
    "status": "배송준비",
    "amount": 460000,
    "orderedAt": "2026-11-25T17:04:00+09:00"
  },
  {
    "id": "ORD-1034",
    "customer": "오건우",
    "status": "취소",
    "amount": 219000,
    "orderedAt": "2026-11-10T18:21:00+09:00"
  },
  {
    "id": "ORD-1035",
    "customer": "송하은",
    "status": "배송중",
    "amount": 458000,
    "orderedAt": "2026-11-23T19:38:00+09:00"
  },
  {
    "id": "ORD-1036",
    "customer": "강예린",
    "status": "결제완료",
    "amount": 217000,
    "orderedAt": "2026-11-08T20:55:00+09:00"
  },
  {
    "id": "ORD-1037",
    "customer": "서다은",
    "status": "배송완료",
    "amount": 456000,
    "orderedAt": "2026-11-21T09:12:00+09:00"
  },
  {
    "id": "ORD-1038",
    "customer": "전우진",
    "status": "배송준비",
    "amount": 215000,
    "orderedAt": "2026-11-06T10:29:00+09:00"
  },
  {
    "id": "ORD-1039",
    "customer": "조도윤",
    "status": "취소",
    "amount": 454000,
    "orderedAt": "2026-11-19T11:46:00+09:00"
  },
  {
    "id": "ORD-1040",
    "customer": "신준혁",
    "status": "배송중",
    "amount": 213000,
    "orderedAt": "2026-11-04T12:03:00+09:00"
  }
];
