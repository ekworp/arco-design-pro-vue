import qs from 'query-string';
import setupMock, {
  registerMock,
  successResponseWrap,
} from '@/utils/setup-mock';
import { GetParams } from '@/types/global';

const data = {
  list: Array.from({ length: 55 }, (_, index) => ({
    id: `Ab-${String(index + 1).padStart(6, '0')}`,
    number: String((index % 9) + 1).repeat(2),
    name: `CONTENT${String(index + 1).padStart(2, '0')}`,
    contentType: ['img', 'horizontalVideo', 'verticalVideo'][index % 3],
    count: String((index % 8) + 1).repeat(2),
    status: index % 2 ? 'offline' : 'online',
    filterType: index % 2 ? 'rules' : 'artificial',
    createdTime: '2024-01-01 12:00:00',
  })),
};

setupMock({
  setup() {
    registerMock(new RegExp('/api/list/policy'), (params: GetParams) => {
      const { current = 1, pageSize = 10 } = qs.parseUrl(params.url).query;
      const p = current as number;
      const ps = pageSize as number;
      return successResponseWrap({
        list: data.list.slice((p - 1) * ps, p * ps),
        total: 55,
      });
    });
  },
});
