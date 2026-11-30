import { registerMock } from '@/utils/setup-mock';
import setupMock, { successResponseWrap } from '@/utils/setup-mock';
import { PostData } from '@/types/global';

setupMock({
  setup() {
    registerMock(new RegExp('/api/data-chain-growth'), (params: PostData) => {
      const { quota } = JSON.parse(params.body);
      const getLineData = () => {
        return {
          xAxis: Array.from({ length: 12 })
            .fill(0)
            .map((_item, index) => `${index + 1}日`),
          data: {
            name: quota,
            value: Array.from({ length: 12 })
              .fill(0)
              .map(() => 2000),
          },
        };
      };
      return successResponseWrap({
        count: 2000,
        growth: 60,
        chartData: getLineData(),
      });
    });
    // v2
    registerMock(new RegExp('/api/data-overview'), () => {
      const generateLineData = (name: string) => {
        return {
          name,
          count: 1000,
          value: Array.from({ length: 8 })
            .fill(0)
            .map(() => 2000),
        };
      };
      const xAxis = Array.from({ length: 8 })
        .fill(0)
        .map((_item, index) => {
          return `12.1${index}`;
        });
      return successResponseWrap({
        xAxis,
        data: [
          generateLineData('内容生产量'),
          generateLineData('内容点击量'),
          generateLineData('内容曝光量'),
          generateLineData('活跃用户数'),
        ],
      });
    });
  },
});
