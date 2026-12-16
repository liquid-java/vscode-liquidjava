import liquidjava.specification.Refinement;

class Countdown {
    void pause(@Refinement("_ >= 0") int seconds) {}

    void launch() {
        int left = 10;
        while (left > 0) {
            left = left - 3;
            pause(left);
        }
    }
}
