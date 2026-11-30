import setupMock, {
  registerMock,
  successResponseWrap,
  // failResponseWrap,
} from '@/utils/setup-mock';

setupMock({
  setup() {
    registerMock(new RegExp('/api/chat/list'), () => {
      // return failResponseWrap(null, '重新登陆', 50008);
      return successResponseWrap(
        Array.from({ length: 5 }, (_, index) => ({
          id: index + 1,
          username: `用户${7352772 + index}`,
          content: '马上就开始了，好激动！',
          time: '13:09:12',
          isCollect: index % 2 === 0,
        })),
      );
    });
  },
});
