---
title: "Record trong Java: bớt viết lớp dữ liệu dài dòng"
description: Record làm giúp gì, kiểm tra dữ liệu đặt ở đâu, và cái bẫy khiến một record vẫn bị sửa từ bên ngoài.
pubDate: 2026-12-01
tags: [Java]
---

Rất nhiều lớp trong một dự án Java chỉ để **chở dữ liệu**: vài trường, hàm đọc, rồi `equals`,
`hashCode`, `toString`. Từ Java 16, `record` viết thay bạn phần lặp đi lặp lại đó. Các ví dụ dưới
đây chạy trên Java 21.

## Lớp dữ liệu kiểu cũ

Một sản phẩm chỉ có tên và giá, nhưng phải viết chừng này:

```java title="SanPham.java"
import java.util.Objects;

public final class SanPham {
    private final String ten;
    private final long gia;

    public SanPham(String ten, long gia) {
        this.ten = ten;
        this.gia = gia;
    }

    public String ten() { return ten; }
    public long gia() { return gia; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof SanPham khac)) return false;
        return gia == khac.gia && Objects.equals(ten, khac.ten);
    }

    @Override
    public int hashCode() { return Objects.hash(ten, gia); }

    @Override
    public String toString() { return "SanPham[ten=" + ten + ", gia=" + gia + "]"; }
}
```

Thêm một trường là phải sửa bốn, năm chỗ. Quên sửa `equals` thì chương trình vẫn biên dịch bình
thường và lỗi chỉ lộ ra lúc chạy.

## Viết lại bằng record

```java title="SanPham.java"
public record SanPham(String ten, long gia) {}
```

Từ một dòng này, trình biên dịch tạo sẵn:

- các trường `private final`
- constructor nhận đủ các thành phần
- hàm đọc `ten()` và `gia()`, **không có** tiền tố `get`
- `equals`, `hashCode` và `toString` tính theo mọi thành phần

```java
var a = new SanPham("Bàn phím", 450_000);
var b = new SanPham("Bàn phím", 450_000);

System.out.println(a.ten());      // Bàn phím
System.out.println(a.equals(b));  // true
System.out.println(a == b);       // false
System.out.println(a);            // SanPham[ten=Bàn phím, gia=450000]
```

`equals` so sánh **giá trị**, còn `==` vẫn so sánh **tham chiếu**. Hai đối tượng giống hệt nhau
vẫn là hai đối tượng.

Record luôn là `final` và không kế thừa được lớp khác, nhưng vẫn `implements` interface và có thêm
phương thức như bình thường. Nó không được khai báo thêm trường nào ngoài các thành phần, trừ
trường `static`.

## Kiểm tra dữ liệu ngay khi tạo

Dùng **compact constructor**: không có danh sách tham số, và bạn không phải tự gán vào trường.

```java title="SanPham.java" {2-6}
public record SanPham(String ten, long gia) {
    public SanPham {
        if (ten == null || ten.isBlank()) throw new IllegalArgumentException("Tên không được để trống");
        if (gia < 0) throw new IllegalArgumentException("Giá không được âm");
        ten = ten.strip();
    }
}
```

Giá trị của tham số `ten` sau khi `strip()` mới được gán vào trường:

```java
System.out.println(new SanPham("  Chuột  ", 200_000));  // SanPham[ten=Chuột, gia=200000]
new SanPham("Chuột", -1);  // ném IllegalArgumentException: Giá không được âm
```

Nhờ vậy không tồn tại một `SanPham` sai dữ liệu ở bất kỳ đâu trong chương trình.

## Cái bẫy: record không bất biến sâu

Trường của record là `final`, nghĩa là **không gán lại được**. Đối tượng mà trường đó trỏ tới thì
vẫn sửa được:

```java
import java.util.ArrayList;
import java.util.List;

record DonHang(String ma, List<String> mon) {}

var gio = new ArrayList<>(List.of("Cà phê"));
var don = new DonHang("D01", gio);
gio.add("Bánh mì");

System.out.println(don.mon());  // [Cà phê, Bánh mì]
```

Record chỉ giữ tham chiếu tới đúng danh sách mà bên ngoài đang cầm:

![Sơ đồ: biến gio và thành phần mon của record cùng trỏ tới một ArrayList](./anh/record-trong-java/tham-chieu.svg "Hai tham chiếu, một danh sách: sửa qua gio thì don.mon() đổi theo")

Cách sửa là chụp lại một bản không sửa được bằng `List.copyOf`:

```java {2}
record DonHang(String ma, List<String> mon) {
    DonHang { mon = List.copyOf(mon); }
}
```

Chạy lại đoạn trên, `don.mon()` chỉ còn `[Cà phê]`, và `don.mon().add("Trà")` sẽ ném
`UnsupportedOperationException`. Lưu ý `List.copyOf` không nhận danh sách `null` hay phần tử `null`.

## Dùng cùng switch

Java 21 cho phép tách luôn các thành phần của record trong `switch`. Kết hợp với `sealed`, trình
biên dịch biết đủ mọi trường hợp:

```java title="Hinh.java"
sealed interface Hinh permits HinhTron, ChuNhat {}
record HinhTron(double banKinh) implements Hinh {}
record ChuNhat(double rong, double cao) implements Hinh {}

static double dienTich(Hinh hinh) {
    return switch (hinh) {
        case HinhTron(double r) -> Math.PI * r * r;
        case ChuNhat(double rong, double cao) -> rong * cao;
    };
}
```

Không cần `default`. Nếu sau này thêm một hình mới vào `permits` mà quên xử lý, code **không biên
dịch được**, thay vì âm thầm chạy sai.

## Khi nào không nên dùng

| Trường hợp | Lý do |
|------------|-------|
| Entity của JPA/Hibernate | Entity cần constructor không tham số và lớp không được `final` |
| Đối tượng đổi trạng thái liên tục | Record không cho gán lại trường |
| Cần kế thừa từ một lớp | Record không kế thừa được lớp khác |
| Rất nhiều trường tuỳ chọn | Constructor dài, dễ truyền nhầm thứ tự |

Quy tắc ngắn: nếu một lớp được định nghĩa hoàn toàn bằng dữ liệu nó chứa, hãy nghĩ tới `record`
trước.
