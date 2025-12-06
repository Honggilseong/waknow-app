import { CommonSafeArea } from '@/components/CommonSafeArea';
import { Button } from '@/components/Button';
import { Card } from '@/components/card/Card';

const HomeScreen = () => {
  return (
    <CommonSafeArea>
      <Card>
        <Button title="Apply" size="lg" />
      </Card>
    </CommonSafeArea>
  );
};

export default HomeScreen;
