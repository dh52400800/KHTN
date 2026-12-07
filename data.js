const allSubjects = {
  //   "he-dieu-hanh-gk": {
  //     name: "Hệ Điều Hành (GK)",
  //     durationMinutes: 20,
  //     data: [
  //       {
  //         id: "1",
  //         question:
  //           "Tiến trình đang thực thi sẽ chuyển về loại danh sách nào khi xảy ra sự kiện đợi một thao tác nhập/xuất hoàn tất, yêu cầu tài nguyên dữ liệu chưa được thỏa mãn, yêu cầu tạm dừng:",
  //         image: null,
  //         options: [
  //           "a. Danh sách sẵn sàng (Ready list)",
  //           "b. Danh sách tác vụ (Job list)",
  //           "c. Danh sách chờ đợi (Waiting list)",
  //           "d. Không câu nào đúng",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "2",
  //         question:
  //           "Trong toàn bộ hệ thống hệ điều hành sử dụng bao nhiêu danh sách sẵn sàng:",
  //         image: null,
  //         options: [
  //           "a. 2 danh sách",
  //           "b. 1 danh sách",
  //           "c. Một danh sách cho mỗi tiến trình",
  //           "d. Một danh sách cho mỗi tài nguyên (thiết bị ngoại vi)",
  //           "e. Câu c, d là đúng",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "3",
  //         question:
  //           "Giải thuật điều phối đơn giản và dễ cài đặt nhưng không thích hợp với các hệ thống nhiều người dùng thuộc loại:",
  //         image: null,
  //         options: [
  //           "a. Điều phối độc quyền",
  //           "b. Điều phối không độc quyền",
  //           "c. Không câu nào đúng",
  //           "d. Cả hai câu đều đúng",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "4",
  //         question:
  //           "Nguyên lý phân phối độc quyền thường thích hợp với các hệ xử lý:",
  //         image: null,
  //         options: [
  //           "a. Hệ thống xử lý theo thời gian thực",
  //           "b. Hệ thống đa chương",
  //           "c. Hệ thống chia sẻ tương tác",
  //           "d. Hệ thống xử lý theo lô",
  //           "e. Không câu nào đúng",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "5",
  //         question:
  //           "Khi một tiến trình người dùng gọi đến một lời gọi hệ thống, tiến trình của hệ điều hành xử lý lời gọi này hoạt động theo chế độ:",
  //         image: null,
  //         options: [
  //           "a. Không đặc quyền",
  //           "b. Đặc quyền",
  //           "c. Không câu nào đúng",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "6",
  //         question:
  //           "Giả tiến trình A sinh ra tiểu trình B, C, câu nào sau đây là KHÔNG chính xác:",
  //         image: null,
  //         options: [
  //           "a. Tiểu trình B và C không sử dụng chung con trỏ lệnh",
  //           "b. Tiểu trình B và C không sử dụng chung tập thanh ghi",
  //           "c. Tiểu trình B và C không sử dụng chung stack",
  //           "d. Tiểu trình B và C không sử dụng chung không gian địa chỉ",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "7",
  //         question:
  //           "Hệ điều hành sử dụng các thành phần nào sau đây để chuyển đổi ngữ cảnh và trao CPU cho một tiến trình khác:",
  //         image: null,
  //         options: [
  //           "a. Bộ điều phối (Scheduler)",
  //           "b. Bộ phân chia (Dispatcher)",
  //           "c. Khối quản lý tiến trình",
  //           "d. Khối quản lý tài nguyên",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "8",
  //         question:
  //           "Để các tiến trình chia sẻ CPU một cách công bằng, không có tiến trình nào phải chờ đợi vô hạn, hệ điều hành dùng thành phần nào:",
  //         image: null,
  //         options: [
  //           "a. Bộ điều phối (Scheduler)",
  //           "b. Khối quản lý tiến trình",
  //           "c. Khối quản lý tài nguyên",
  //           "d. Bộ phân chia",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "9",
  //         question:
  //           "PCB chứa thông tin về danh sách các tài nguyên hệ thống mà tiến trình đang sử dụng thuộc loại thành phần nào:",
  //         image: null,
  //         options: [
  //           "a. Định danh của tiến trình",
  //           "b. Trạng thái của tiến trình",
  //           "c. Thông tin giao tiếp",
  //           "d. Ngữ cảnh của tiến trình",
  //           "e. Thông tin thống kê",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "10",
  //         question:
  //           "Khi một tiến trình kết thúc xử lý, hệ điều hành hủy bỏ nó bằng một số hoạt động, hoạt động nào sau đây là KHÔNG cần thiết:",
  //         image: null,
  //         options: [
  //           "a. Huỷ bỏ định danh của tiến trình",
  //           "b. Thu hồi các tài nguyên cấp phát cho tiến trình",
  //           "c. Huỷ tiến trình ra khỏi tất cả các danh sách quản lý của hệ thống",
  //           "d. Huỷ bỏ PCB của tiến trình",
  //           "e. câu b,c là đúng",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "11",
  //         question:
  //           "Lời gọi hệ thống là lệnh do hệ điều hành cung cấp dùng để giao tiếp giữa hệ điều hành và:",
  //         image: null,
  //         options: [
  //           "a. Tiến trình",
  //           "b. Chương trình ứng dụng",
  //           "c. Phần cứng máy tính",
  //           "d. Người sử dụng",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "12",
  //         question:
  //           "Trong các cấu trúc của hệ điều hành sau đây, cấu trúc nào tương thích dễ dàng với mô hình hệ thống phân tán:",
  //         image: null,
  //         options: [
  //           "a. Cấu trúc đơn giản",
  //           "b. Cấu trúc theo lớp",
  //           "c. Cấu trúc máy ảo",
  //           "d. Cấu trúc Servicer-client",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "13",
  //         question: "Câu nào sau đây là KHÔNG chính xác:",
  //         image: null,
  //         options: [
  //           "a. Tiến trình là một chương trình đang ở trong bộ nhớ",
  //           "b. Tiến trình là một chương trình đang xử lý, sở hữu một không gian địa chỉ, một con trỏ lệnh, một tập các thanh ghi và stack",
  //           "c. Tiến trình tự quyết định thời điểm cần dừng hoạt động đang xử lý để phục vụ tiến trình khác",
  //           "d. Các tiến trình có thể liên lạc với nhau không thông qua hệ điều hành",
  //           "e. Câu c,d là đúng",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "14",
  //         question:
  //           "Tiến trình yêu cầu một tài nguyên nhưng chưa được đáp ứng vì tài nguyên chưa sẵn sàng, hoặc tiến trình phải chờ một sự kiện hay thao tác nhập xuất thuộc dạng chuyển trạng thái nào sau đây:",
  //         image: null,
  //         options: [
  //           "a. Running -> Ready",
  //           "b. Ready -> Running",
  //           "c. Running -> Blocked",
  //           "d. Blocked -> Ready",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "15",
  //         question:
  //           "Máy tính có thể lưu trữ thông tin trong nhiều dạng thiết bị vật lý khác nhau như băng từ, đĩa từ... Để thống nhất cách truy xuất hệ thống lưu trữ trong máy tính, hệ điều hành định nghĩa một đơn vị lưu trữ là:",
  //         image: null,
  //         options: ["a. Thư mục", "b. Partition", "c. FAT", "d. Tập tin"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "16",
  //         question:
  //           "Ở cấu trúc phân lớp, tập hợp các lời gọi hệ thống được tạo ra bởi:",
  //         image: null,
  //         options: [
  //           "a. Lớp phần cứng",
  //           "b. Lớp giao tiếp với người sử dụng",
  //           "c. Lớp ứng dụng",
  //           "d. Lớp kế lớp phần cứng - hạt nhân",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "17",
  //         question:
  //           "Hệ điều hành là chương trình hoạt động giữa người sử dụng với:",
  //         image: null,
  //         options: [
  //           "a. Phần mềm của máy tính",
  //           "b. Phần cứng của máy tính",
  //           "c. Các chương trình ứng dụng",
  //           "d. CPU và bộ nhớ",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "18",
  //         question:
  //           "Trong việc phân loại mô hình hệ điều hành, loại có nhiều bộ xử lý cùng chia sẻ hệ thống đường truyền, dữ liệu, đồng hồ, bộ nhớ, các thiết bị ngoại vi thuộc dạng:",
  //         image: null,
  //         options: [
  //           "a. Hệ thống xử lý đa chương",
  //           "b. Hệ thống xử lý đa nhiệm",
  //           "c. Hệ thống xử lý song song",
  //           "d. Hệ thống xử lý phân tán",
  //           "e. Hệ thống xử lý thời gian thực",
  //         ],
  //         correctIndex: 2,
  //       },
  //     ],
  //   },
  //   "he-dieu-hanh-ck": {
  //     name: "Hệ Điều Hành (CK)",
  //     durationMinutes: 60,
  //     data: [
  //       // 20 CÂU HỎI TỪ HÌNH ẢNH
  //       {
  //         id: "1",
  //         question:
  //           "Ký hiệu nào được dùng để chuyển hướng dữ liệu xuất ra và ghi đè vào một tập tin?",
  //         image: null,
  //         options: ["a. >>", "b. |", "c. <", "d. >"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "2",
  //         question:
  //           "Tập tin lưu trữ các thông tin về tài khoản người dùng trên hệ thống Linux là tập tin nào?",
  //         image: null,
  //         options: [
  //           "a. /etc/shadow",
  //           "b. /etc/profile",
  //           "c. /etc/passwd",
  //           "d. /etc/group",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "3",
  //         question:
  //           "Lệnh nào sau đây dùng để hiển thị 5 dòng cuối cùng của tập tin baitho.txt?",
  //         image: null,
  //         options: [
  //           "a. cat -5 baitho.txt",
  //           "b. tail -5 baitho.txt",
  //           "c. head -5 baitho.txt",
  //           "d. more -5 baitho.txt",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "4",
  //         question:
  //           "Giá trị số hệ bát phân (octal) của quyền rwxr-xr-- là bao nhiêu?",
  //         image: null,
  //         options: ["a. 644", "b. 754", "c. 744", "d. 755"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "5",
  //         question:
  //           "Lệnh nào dùng để thay đổi định danh nhóm (GID) của một nhóm đã tồn tại?",
  //         image: null,
  //         options: [
  //           "a. usermod -G",
  //           "b. groupset -id",
  //           "c. groupmod -g",
  //           "d. groupadd -g",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "6",
  //         question:
  //           "Lệnh nào sau đây dùng để xem đường dẫn thư mục làm việc hiện hành?",
  //         image: null,
  //         options: ["a. dir", "b. pwd", "c. ls", "d. cd"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "7",
  //         question:
  //           "Để kết nối kết quả xuất của lệnh này làm dữ liệu nhập cho lệnh khác, ta dùng ký hiệu nào?",
  //         image: null,
  //         options: ["a. &", "b. >", "c. :", "d. |"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "8",
  //         question: "Lệnh 'wc -w filename' dùng để làm gì?",
  //         image: null,
  //         options: [
  //           "a. Xem kích thước file",
  //           "b. Đếm số từ",
  //           "c. Đếm số ký tự",
  //           "d. Đếm số dòng",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "9",
  //         question: "Lệnh nào dùng để đổi tên tập tin hoặc di chuyển tập tin?",
  //         image: null,
  //         options: ["a. mv", "b. rm", "c. cp", "d. rn"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "10",
  //         question:
  //           "Tùy chọn nào của lệnh ls dùng để liệt kê tất cả các tập tin, kể cả tập tin ẩn?",
  //         image: null,
  //         options: ["a. -R", "b. -h", "c. -l", "d. -a"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "11",
  //         question: "Lệnh mkdir -p dir1/dir2 có chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Tạo thư mục cha dir1 và thư mục con dir2 cùng lúc",
  //           "b. Di chuyển dir1 vào dir2",
  //           "c. Xóa thư mục dir1 và dir2",
  //           "d. Sao chép dir1 sang dir2",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "12",
  //         question:
  //           "Lệnh nào dùng để kiểm tra địa chỉ IP của các giao diện mạng trên máy Linux?",
  //         image: null,
  //         options: ["a. ipconfig", "b. route", "c. netstat", "d. ip addr"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "13",
  //         question:
  //           "Lệnh nào dùng để thay đổi chủ sở hữu (owner) của một tập tin?",
  //         image: null,
  //         options: ["a. chgrp", "b. chown", "c. chmod", "d. useradd"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "14",
  //         question:
  //           "Để tìm tất cả các file có đuôi .log trong thư mục /var và các thư mục con, bạn dùng lệnh nào?",
  //         image: null,
  //         options: [
  //           "a. find /var -name '*.log'",
  //           "b. grep -r '.log' /var",
  //           "c. ls -R /var/*.log",
  //           "d. locate /var/log",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "15",
  //         question:
  //           "Thư mục nào chứa các tập tin cấu hình của hệ thống và các dịch vụ?",
  //         image: null,
  //         options: ["a. /home", "b. /usr", "c. /bin", "d. /etc"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "16",
  //         question: "Lệnh useradd -g cntt2004 user01 có ý nghĩa gì?",
  //         image: null,
  //         options: [
  //           "a. Thêm tài khoản user01 và đưa vào nhóm cntt2004",
  //           "b. Đổi tên user01 thành cntt2004",
  //           "c. Thêm user01 vào hệ thống và đặt làm nhóm trưởng cntt2004",
  //           "d. Xóa user01 khỏi nhóm cntt2004",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "17",
  //         question:
  //           "Để chuyển đổi sang tài khoản người dùng khác mà không cần đăng xuất, ta dùng lệnh:",
  //         image: null,
  //         options: ["a. userchg", "b. su", "c. login", "d. switch"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "18",
  //         question:
  //           "Tùy chọn nào của lệnh rm cho phép xóa một thư mục chứa dữ liệu bên trong?",
  //         image: null,
  //         options: ["a. -i", "b. -f", "c. -r", "d. -d"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "19",
  //         question:
  //           "Lệnh nào dùng để kết hợp nội dung của hai tập tin file1 và file2 vào tập tin mới file3?",
  //         image: null,
  //         options: [
  //           "a. cat file1 file2 > file3",
  //           "b. cp file1 file2 > file3",
  //           "c. join file1 file2 file3",
  //           "d. mv file1 file2 file3",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "20",
  //         question:
  //           "Trong lệnh chmod 754 file, người dùng thuộc nhóm (group) có quyền gì?",
  //         image: null,
  //         options: [
  //           "a. Đọc và ghi (rw-)",
  //           "b. Toàn quyền (rwx)",
  //           "c. Đọc và thực thi (r-x)",
  //           "d. Chỉ đọc (r--)",
  //         ],
  //         correctIndex: 2,
  //       },

  //       // 30 CÂU HỎI THÊM TỪ TÀI LIỆU
  //       {
  //         id: "21",
  //         question:
  //           "Thư mục nào lưu trữ các tập tin thực thi của hệ thống (system binaries) thường dành riêng cho người quản trị (root)?",
  //         image: null,
  //         options: ["a. /sbin", "b. /bin", "c. /etc", "d. /var"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "22",
  //         question: "Lệnh nào sau đây dùng để tạo một tập tin rỗng (0 bytes)?",
  //         image: null,
  //         options: ["a. cat", "b. touch", "c. mkdir", "d. nano"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "23",
  //         question:
  //           "Tham số nào của lệnh 'ls' dùng để liệt kê đầy đủ (long listing) thông tin về tập tin như quyền, chủ sở hữu, kích thước?",
  //         image: null,
  //         options: ["a. -a", "b. -d", "c. -l", "d. -R"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "24",
  //         question:
  //           "Ký hiệu nào được thêm vào cuối dòng lệnh để chạy một ứng dụng ở chế độ nền (background), trả lại dấu nhắc hệ thống?",
  //         image: null,
  //         options: ["a. ;", "b. |", "c. \\", "d. &"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "25",
  //         question:
  //           "Lệnh 'cd ..' thực hiện chức năng gì trong hệ thống tập tin Linux?",
  //         image: null,
  //         options: [
  //           "a. Chuyển về thư mục chủ (home)",
  //           "b. Chuyển đến thư mục gốc (root)",
  //           "c. Chuyển đến thư mục cha (ngay trên thư mục hiện hành)",
  //           "d. Làm mới thư mục hiện hành",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "26",
  //         question:
  //           "Cú pháp lệnh nào được dùng để tạo một liên kết mềm (nối tắt) tên là 'lienket' trỏ đến tập tin 'file'?",
  //         image: null,
  //         options: [
  //           "a. ln -s file lienket",
  //           "b. link -s file lienket",
  //           "c. ln file lienket",
  //           "d. cp -s file lienket",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "27",
  //         question:
  //           "Lệnh nào chỉ có thể dùng để xóa bỏ một thư mục rỗng (không chứa tập tin hay thư mục con bên trong)?",
  //         image: null,
  //         options: ["a. rm", "b. rmdir", "c. deldir", "d. remove"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "28",
  //         question:
  //           "Lệnh 'chmod u+x,g-w file' có ý nghĩa như thế nào đối với quyền truy cập của 'file'?",
  //         image: null,
  //         options: [
  //           "a. Giao quyền thực thi cho nhóm, rút quyền ghi của người dùng",
  //           "b. Giao quyền thực thi cho mọi người, rút quyền ghi của nhóm",
  //           "c. Giao quyền thực thi cho người dùng, rút quyền ghi của nhóm",
  //           "d. Rút quyền thực thi của người dùng, giao quyền ghi cho nhóm",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "29",
  //         question:
  //           "Nếu giá trị umask là 022, quyền truy xuất thực tế khi tạo một thư mục mới sẽ là bao nhiêu (biết mức quyền cơ sở là 777)?",
  //         image: null,
  //         options: ["a. 777", "b. 644", "c. 666", "d. 755"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "30",
  //         question:
  //           "Lệnh nào chuyên dùng để chuyển tập tin thành sở hữu của một nhóm (group) người dùng khác?",
  //         image: null,
  //         options: ["a. chown", "b. chgrp", "c. chmod", "d. usermod"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "31",
  //         question:
  //           "Các thông tin về cấu trúc các nhóm (group) người sử dụng trên hệ thống Linux được lưu trữ trong tập tin nào?",
  //         image: null,
  //         options: [
  //           "a. /etc/group",
  //           "b. /etc/passwd",
  //           "c. /etc/shadow",
  //           "d. /etc/profile",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "32",
  //         question:
  //           "Để xóa bỏ hoàn toàn một tài khoản người dùng mang tên 'user02' khỏi hệ thống, ta dùng lệnh nào?",
  //         image: null,
  //         options: [
  //           "a. rmuser user02",
  //           "b. userdel user02",
  //           "c. deluser user02",
  //           "d. usermod -d user02",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "33",
  //         question:
  //           "Trong trình soạn thảo vi, lệnh nào dùng để thoát ra và hủy bỏ (không ghi lại) những thay đổi vừa thực hiện?",
  //         image: null,
  //         options: ["a. :wq", "b. :x", "c. :q!", "d. ZZ"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "34",
  //         question:
  //           "Khi đang ở chế độ lệnh (Command mode) của trình soạn thảo vi, thao tác nào dùng để xóa toàn bộ dòng mà con trỏ đang ở trên?",
  //         image: null,
  //         options: ["a. dw", "b. D", "c. x", "d. dd"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "35",
  //         question:
  //           "Lệnh nào dùng để xem danh sách các tiến trình (process) đang hoạt động trên hệ thống?",
  //         image: null,
  //         options: ["a. ps", "b. proc", "c. ls", "d. tasks"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "36",
  //         question:
  //           "Cú pháp lệnh nào được sử dụng để báo chấm dứt một tiến trình thông qua số hiệu (PID) của tiến trình đó?",
  //         image: null,
  //         options: [
  //           "a. stop [pid]",
  //           "b. kill [pid]",
  //           "c. rm [pid]",
  //           "d. end [pid]",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "37",
  //         question:
  //           "Lệnh 'apt-get update' trong hệ điều hành Ubuntu thực hiện công việc gì?",
  //         image: null,
  //         options: [
  //           "a. Nâng cấp tất cả các phần mềm đang cài đặt",
  //           "b. Xóa các tập tin tạm của hệ thống APT",
  //           "c. Cập nhật danh sách các gói phần mềm từ các nguồn cung cấp",
  //           "d. Cài đặt một gói phần mềm mới vào hệ thống",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "38",
  //         question:
  //           "Lệnh nào cho biết thông tin về phiên bản của nhân (kernel) Linux đang sử dụng?",
  //         image: null,
  //         options: ["a. uname -a", "b. kernel -v", "c. ver", "d. uname -r"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "39",
  //         question:
  //           "Lệnh nào dùng để kiểm tra thông tin dung lượng đĩa còn trống trên các hệ thống tập tin đã được gắn kết?",
  //         image: null,
  //         options: ["a. df", "b. du", "c. fdisk", "d. lsblk"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "40",
  //         question: "Lệnh 'tar cvf archive.tar file1 file2' có chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Giải nén tập tin archive.tar",
  //           "b. Tạo ra một tập tin archive.tar chứa các tập tin file1, file2",
  //           "c. Nén file1 và file2 thành định dạng .gz",
  //           "d. Hiển thị nội dung bên trong tập tin nén archive.tar",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "41",
  //         question:
  //           "Khi chạy lệnh 'gzip file.txt', hệ thống sẽ tạo ra tập tin có tên mặc định là gì?",
  //         image: null,
  //         options: [
  //           "a. file.gz",
  //           "b. file.txt.tar",
  //           "c. file.txt.gz",
  //           "d. file.zip",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "42",
  //         question:
  //           "Lệnh nào thường được dùng để hiển thị thông tin cấu hình mạng của tất cả các giao diện mạng đang có trên hệ thống cũ?",
  //         image: null,
  //         options: ["a. netconfig", "b. ping", "c. route", "d. ifconfig -a"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "43",
  //         question:
  //           "Lệnh nào dùng để xóa trắng hoàn toàn màn hình làm việc của thiết bị cuối (terminal)?",
  //         image: null,
  //         options: ["a. clear", "b. cls", "c. clean", "d. erase"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "44",
  //         question:
  //           "Dấu chấm phẩy (;) được dùng để làm gì khi thao tác nhập lệnh trên Terminal?",
  //         image: null,
  //         options: [
  //           "a. Chuyển kết quả đầu ra làm đầu vào cho lệnh khác",
  //           "b. Làm dấu phân cách để thực hiện tuần tự nhiều lệnh trên cùng một dòng",
  //           "c. Dừng một lệnh đang chạy",
  //           "d. Chạy lệnh dưới quyền quản trị viên",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "45",
  //         question:
  //           "Lệnh 'grep' có chức năng chính là gì trong các thao tác xử lý tập tin?",
  //         image: null,
  //         options: [
  //           "a. Thay thế chuỗi ký tự này bằng chuỗi ký tự khác",
  //           "b. Đếm số lượng từ và dòng",
  //           "c. Tìm kiếm nội dung chứa chuỗi ký tự cụ thể trong tập tin",
  //           "d. So sánh sự khác nhau giữa hai tập tin",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "46",
  //         question:
  //           "Thư mục '/dev' trong cấu trúc cây thư mục Linux chứa những thông tin gì?",
  //         image: null,
  //         options: [
  //           "a. Các ứng dụng quan trọng của hệ thống",
  //           "b. Các tập tin cấu hình cho quá trình khởi động",
  //           "c. Thư mục cá nhân của người dùng",
  //           "d. Các tập tin chứng nhận đại diện cho các thiết bị phần cứng",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "47",
  //         question:
  //           "Lệnh nào dùng để gắn kết một hệ thống tập tin của thiết bị (như USB, CD-ROM) vào cây thư mục hiện tại của Linux?",
  //         image: null,
  //         options: ["a. mount", "b. umount", "c. fdisk", "d. mkfs"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "48",
  //         question:
  //           "Khi sử dụng trình soạn thảo vi, để chuyển từ chế độ lệnh (Command mode) sang chế độ chèn (Insert mode), ta nhấn phím nào?",
  //         image: null,
  //         options: ["a. Phím ESC", "b. Phím i", "c. Phím ZZ", "d. Phím Ctrl"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "49",
  //         question:
  //           "Để hiển thị mặc định 10 dòng đầu tiên của tập tin, ta dùng lệnh nào?",
  //         image: null,
  //         options: ["a. tail", "b. less", "c. head", "d. top"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "50",
  //         question: "Trong trình soạn thảo vi, lệnh `:wq` có tác dụng gì?",
  //         image: null,
  //         options: [
  //           "a. Thoát và không lưu",
  //           "b. Hiển thị số dòng",
  //           "c. Tìm kiếm chuỗi ký tự",
  //           "d. Lưu lại các chỉnh sửa và thoát",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "51",
  //         question:
  //           "Trong trình soạn thảo vi, phím lệnh nào dùng để di chuyển con trỏ xuống một dòng?",
  //         image: null,
  //         options: ["a. k", "b. j", "c. h", "d. l"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "52",
  //         question:
  //           "Trong trình soạn thảo vi, phím lệnh nào dùng để di chuyển con trỏ lên trên một dòng?",
  //         image: null,
  //         options: ["a. j", "b. h", "c. k", "d. l"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "53",
  //         question:
  //           "Để chèn văn bản ở phần đầu của dòng hiện tại trong vi, ta dùng phím nào?",
  //         image: null,
  //         options: ["a. i", "b. A", "c. a", "d. I"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "54",
  //         question:
  //           "Phím lệnh nào trong vi tạo một dòng mới để nhập văn bản nằm ngay dưới vị trí con trỏ hiện tại?",
  //         image: null,
  //         options: ["a. O", "b. o", "c. i", "d. a"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "55",
  //         question:
  //           "Trong vi, lệnh nào dùng để nối (nhập) dòng hiện tại với dòng kế tiếp thành một dòng?",
  //         image: null,
  //         options: ["a. J", "b. u", "c. P", "d. yy"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "56",
  //         question: "Lệnh `:set nu` trong trình soạn thảo vi dùng để làm gì?",
  //         image: null,
  //         options: [
  //           "a. Bỏ qua kiểu chữ khi tìm kiếm",
  //           "b. Thiết lập thụt lề tự động",
  //           "c. Hiển thị số dòng ở cạnh trái màn hình",
  //           "d. Đổi file sang chế độ chỉ đọc",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "57",
  //         question:
  //           "Lệnh nào trong vi dùng để bỏ qua kiểu chữ (chữ hoa/chữ thường) khi tìm kiếm?",
  //         image: null,
  //         options: ["a. :set ic", "b. :set noai", "c. :set bf", "d. :set term"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "58",
  //         question:
  //           "Lệnh `:r file` trong chế độ lệnh của vi thực hiện chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Mở một file khác để chỉnh sửa",
  //           "b. Ghi đè file hiện tại",
  //           "c. Đọc nội dung file khác và chèn vào sau dòng hiện tại",
  //           "d. Hiển thị trạng thái của file",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "59",
  //         question:
  //           "Để cho biết thời gian cần thiết để thực hiện xong một lệnh, ta sử dụng cú pháp nào?",
  //         image: null,
  //         options: ["a. date", "b. time command", "c. cal", "d. clock"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "60",
  //         question:
  //           "Tập tin nào chứa thông tin cấu hình của các bộ phận giao diện mạng (interfaces) trên Ubuntu?",
  //         image: null,
  //         options: [
  //           "a. /etc/resolv.conf",
  //           "b. /etc/network/interfaces",
  //           "c. /etc/hosts",
  //           "d. /etc/passwd",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "61",
  //         question:
  //           "Cú pháp nào dưới đây dùng để kích hoạt giao diện cạc mạng eth0?",
  //         image: null,
  //         options: [
  //           "a. ifup eth0",
  //           "b. ifconfig eth0 up",
  //           "c. start eth0",
  //           "d. Cả a và b đều đúng",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "62",
  //         question:
  //           "Để thực thi một lệnh với tư cách của người dùng user01 mà không cần chuyển hẳn sang tài khoản đó, lệnh nào thường được sử dụng (theo bài Lab)?",
  //         image: null,
  //         options: [
  //           "a. switch user",
  //           "b. login",
  //           "c. sudo -u user01",
  //           "d. chown user01",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "63",
  //         question:
  //           "Trong Linux, để thiết lập mật khẩu mới (123) cho user01 mà không cần nhập tương tác từ bàn phím, ta có thể kết hợp qua đường ống pipe lệnh nào?",
  //         image: null,
  //         options: [
  //           'a. echo "123" > passwd',
  //           "b. usermod -p",
  //           "c. passwd user01 123",
  //           'd. echo "user01:123" | sudo chpasswd',
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "64",
  //         question:
  //           "Thư mục nào dùng để lưu lại các tập tin được tạo ra tạm thời (temporary files) trên Linux?",
  //         image: null,
  //         options: ["a. /var", "b. /tmp", "c. /opt", "d. /mnt"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "65",
  //         question:
  //           "Thư mục nào được hệ thống dùng để lưu trữ các thư viện chia sẻ (system libraries)?",
  //         image: null,
  //         options: ["a. /lib", "b. /sbin", "c. /bin", "d. /usr"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "66",
  //         question:
  //           "Trong kết quả trả về của lệnh `ls -l`, ký tự đầu tiên nào cho biết đối tượng đó là một thư mục?",
  //         image: null,
  //         options: ["a. -", "b. l", "c. d", "d. c"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "67",
  //         question:
  //           "Trong kết quả trả về của lệnh `ls -l`, ký tự đầu tiên nào cho biết đối tượng đó là một liên kết (linked file)?",
  //         image: null,
  //         options: ["a. d", "b. c", "c. b", "d. l"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "68",
  //         question:
  //           "Lệnh nào được dùng để tạo một liên kết cứng (hard link) cho tập tin?",
  //         image: null,
  //         options: [
  //           "a. ln source dest",
  //           "b. ln -s source dest",
  //           "c. link source dest",
  //           "d. cp -l source dest",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "69",
  //         question:
  //           "Để xem số liên kết (link number) của một tập tin, ta xem thông tin ở cột thứ mấy trong lệnh `ls -l`?",
  //         image: null,
  //         options: ["a. Cột 1", "b. Cột 2", "c. Cột 3", "d. Cột 4"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "70",
  //         question:
  //           'Cú pháp nào dưới đây dùng để chuyển các thông báo lỗi chuẩn (standard error) bỏ vào "thùng rác" của hệ thống (ẩn lỗi)?',
  //         image: null,
  //         options: [
  //           "a. > /dev/null",
  //           "b. < /dev/null",
  //           "c. 2> /dev/null",
  //           "d. >> /dev/null",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "71",
  //         question:
  //           "Toán tử nào cho phép thực thi lệnh thứ hai chỉ khi lệnh thứ nhất đã thực hiện thành công (không có lỗi)?",
  //         image: null,
  //         options: ["a. ;", "b. &", "c. |", "d. &&"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "72",
  //         question:
  //           "Lệnh hệ thống nào cho phép thực hiện một tác vụ theo thời gian định trước một lần duy nhất?",
  //         image: null,
  //         options: ["a. time", "b. at", "c. date", "d. cron"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "73",
  //         question:
  //           "Lệnh nào dùng để xem lịch tương ứng với một tháng và năm chỉ định?",
  //         image: null,
  //         options: ["a. month", "b. year", "c. cal", "d. date"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "74",
  //         question:
  //           "Tiện ích nào cung cấp một bộ máy tính tay giúp tính toán các biểu thức, hàm toán học trên terminal?",
  //         image: null,
  //         options: ["a. bc", "b. calc", "c. math", "d. count"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "75",
  //         question:
  //           "Trong tiện ích máy tính `bc`, lệnh nào dùng để ấn định kết quả lấy 3 chữ số thập phân?",
  //         image: null,
  //         options: ["a. point=3", "b. dec=3", "c. scale=3", "d. float=3"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "76",
  //         question:
  //           "Mỗi quá trình trong UNIX/Linux gắn với thiết bị nhập chuẩn (bàn phím) có chỉ số (descriptor) tương ứng là bao nhiêu?",
  //         image: null,
  //         options: ["a. 0", "b. 1", "c. 2", "d. 3"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "77",
  //         question:
  //           "Thiết bị xuất chuẩn (màn hình) được hệ thống đánh chỉ số (descriptor) tương ứng là bao nhiêu?",
  //         image: null,
  //         options: ["a. 0", "b. 1", "c. 2", "d. 3"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "78",
  //         question:
  //           "Ký hiệu `<` trong cú pháp thao tác dòng lệnh (VD: `sort < file`) có tác dụng gì?",
  //         image: null,
  //         options: [
  //           "a. Đổi hướng xuất chuẩn",
  //           "b. Nối thêm dữ liệu vào file",
  //           "c. Chạy tiến trình nền",
  //           "d. Đổi hướng nhập chuẩn từ file thay cho bàn phím",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "79",
  //         question:
  //           "Lệnh nào cho phép xem lại danh sách các lệnh cuối cùng đã chạy trong phiên làm việc hiện tại (danh sách history)?",
  //         image: null,
  //         options: ["a. list", "b. fc -l hoặc history", "c. showcmd", "d. past"],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "80",
  //         question:
  //           "Để tìm kiếm tất cả các tập tin thuộc sở hữu của người dùng có tên 'username', cú pháp lệnh `find` nào sau đây là đúng?",
  //         image: null,
  //         options: [
  //           "a. search -user username",
  //           "b. locate -user username",
  //           "c. grep -user username",
  //           "d. find / -user username",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "81",
  //         question: "Lệnh `find / -inum 2810` thực hiện chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Tìm tập tin có kích thước 2810 byte",
  //           "b. Tìm tập tin có số inode bằng 2810",
  //           "c. Tìm thư mục có tên là 2810",
  //           "d. Tìm số lượng 2810 tập tin",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "82",
  //         question:
  //           "Theo bảng lệnh Ubuntu, lệnh `apt-cache search soft` có chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Tìm danh sách các gói phần mềm có tên hoặc mô tả chứa chuỗi 'soft'",
  //           "b. Xóa cache cài đặt của phần mềm 'soft'",
  //           "c. Sửa lỗi gói phần mềm 'soft'",
  //           "d. Cài đặt trực tiếp gói 'soft'",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "83",
  //         question: "Lệnh `apt-cache depends soft` thực hiện việc gì?",
  //         image: null,
  //         options: [
  //           "a. Xóa các gói phần phụ thuộc dư thừa",
  //           "b. Liệt kê các gói phần mềm cần thiết (phụ thuộc) cho gói 'soft'",
  //           "c. Cập nhật gói phần mềm",
  //           "d. Xem thông tin phiên bản của 'soft'",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "84",
  //         question:
  //           "Dựa vào bảng lệnh, lệnh `dpkg -l paquet.deb` dùng để làm gì?",
  //         image: null,
  //         options: [
  //           "a. Giải nén gói phần mềm",
  //           "b. Cài đặt gói phần mềm",
  //           "c. Hiển thị thông tin của gói paquet.deb",
  //           "d. Sửa lỗi gói phần mềm",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "85",
  //         question:
  //           "Lệnh `apt-get dist-upgrade` trên Ubuntu có chức năng chính là gì?",
  //         image: null,
  //         options: [
  //           "a. Xóa bản sao cũ của các ứng dụng",
  //           "b. Sao lưu hệ thống",
  //           "c. Tải mã nguồn của hệ điều hành",
  //           "d. Nâng cấp phiên bản Ubuntu đang có đến phiên bản mới tiếp theo",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "86",
  //         question:
  //           "Cú pháp lệnh nào được dùng để loại bỏ phần mềm cùng với tất cả các tập tin cấu hình của nó (xóa triệt để)?",
  //         image: null,
  //         options: [
  //           "a. apt-get clean soft",
  //           "b. apt-get remove --purge soft",
  //           "c. apt-get autoclean soft",
  //           "d. apt-get delete soft",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "87",
  //         question:
  //           "Lệnh `route add default gw IP` được sử dụng nhằm mục đích gì trong quản trị mạng?",
  //         image: null,
  //         options: [
  //           "a. Thay đổi địa chỉ IP của máy tính",
  //           "b. Tắt giao diện mạng",
  //           "c. Xác định địa chỉ IP của máy làm cổng dẫn đến bên ngoài (gateway mặc định)",
  //           "d. Xóa đường định tuyến hiện tại",
  //         ],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "88",
  //         question:
  //           "Tập tin nào chứa danh sách thông tin cấu hình về các ổ cứng và phân vùng sẽ được gắn (mount) tự động lúc khởi động hệ thống?",
  //         image: null,
  //         options: [
  //           "a. /etc/mtab",
  //           "b. /etc/mount",
  //           "c. /etc/drives",
  //           "d. /etc/fstab",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "89",
  //         question:
  //           'Lệnh nào được dùng để tạo một hệ thống tập tin chuẩn "fat32" trên một phân vùng (ví dụ /dev/hda1)?',
  //         image: null,
  //         options: ["a. mkfs.vfat", "b. format.fat", "c. fat32", "d. mkdosfs"],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "90",
  //         question:
  //           "Lệnh tiêu chuẩn nào trên Linux dùng để khởi động lại máy tính ngay lập tức hoặc tắt máy?",
  //         image: null,
  //         options: [
  //           "a. reboot",
  //           "b. shutdown -h now",
  //           "c. init 0",
  //           "d. poweroff",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "91",
  //         question:
  //           "Lệnh nào cho phép chấm dứt một ứng dụng theo dạng đồ họa (bằng cách ấn chuột click vào cửa sổ của ứng dụng đó)?",
  //         image: null,
  //         options: ["a. kill", "b. pkill", "c. killall", "d. xkill"],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "92",
  //         question: "Cặp lệnh `lsusb` và `lspci` dùng để thực hiện chức năng gì?",
  //         image: null,
  //         options: [
  //           "a. Liệt kê các thiết bị phần cứng cắm qua cổng USB hoặc PCI có mặt trong máy",
  //           "b. Xóa hoặc vô hiệu hóa các thiết bị ngoại vi",
  //           "c. Xem thông tin nhiệt độ và thông số CPU",
  //           "d. Xem thông tin RAM",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "93",
  //         question:
  //           "Cú pháp giải nén nào phù hợp nhất để xử lý tập tin có định dạng lưu trữ `.tar.bz2`?",
  //         image: null,
  //         options: ["a. tar cxvf", "b. tar zxvf", "c. tar jxvf", "d. tar txvf"],
  //         correctIndex: 2,
  //       },
  //       {
  //         id: "94",
  //         question:
  //           "Để tạo ra một tập tin nén định dạng `.tar.gz` chứa toàn bộ nội dung của một thư mục, cú pháp nào là đúng?",
  //         image: null,
  //         options: [
  //           "a. tar xvfz thumuc.tar.gz thumuc",
  //           "b. tar cvfz thumuc.tar.gz thumuc",
  //           "c. tar jcvf thumuc.tar.gz thumuc",
  //           "d. tar ufz thumuc.tar.gz thumuc",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "95",
  //         question:
  //           "Để tạo một nhóm tài khoản mới trên hệ thống, quản trị viên sử dụng lệnh nào?",
  //         image: null,
  //         options: [
  //           "a. addgroup",
  //           "b. creategroup",
  //           "c. newgroup",
  //           "d. groupadd",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "96",
  //         question: "Lệnh `usermod -g nhansu user02` mang ý nghĩa gì?",
  //         image: null,
  //         options: [
  //           "a. Thay đổi tên hiển thị của tài khoản",
  //           "b. Thay đổi nhóm chính của user02 thành nhóm 'nhansu'",
  //           "c. Thêm người dùng mới vào hệ thống",
  //           "d. Khóa tài khoản user02",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "97",
  //         question:
  //           "Mật khẩu mã hóa (hash) của các tài khoản người dùng trên Linux được lưu trữ bảo mật trong tập tin nào?",
  //         image: null,
  //         options: [
  //           "a. /etc/shadow",
  //           "b. /etc/passwd",
  //           "c. /etc/group",
  //           "d. /etc/profile",
  //         ],
  //         correctIndex: 0,
  //       },
  //       {
  //         id: "98",
  //         question:
  //           "Quyền thực thi (execute - `x`) đối với một THƯ MỤC mang ý nghĩa quan trọng gì?",
  //         image: null,
  //         options: [
  //           "a. Xóa thư mục",
  //           "b. Tạo tập tin bên trong",
  //           "c. Hiển thị danh sách tập tin",
  //           "d. Quyền truy xuất qua lại, cho phép người dùng chuyển (cd) vào thư mục đó",
  //         ],
  //         correctIndex: 3,
  //       },
  //       {
  //         id: "99",
  //         question: "Lệnh `chmod og-x file` có tác dụng gì đối với tập tin?",
  //         image: null,
  //         options: [
  //           "a. Thêm quyền thực thi cho nhóm và người khác",
  //           "b. Rút (xóa bỏ) quyền thực thi của nhóm (group) và những người dùng khác (other)",
  //           "c. Rút quyền ghi tập tin của chủ sở hữu",
  //           "d. Rút quyền đọc tập tin của mọi người",
  //         ],
  //         correctIndex: 1,
  //       },
  //       {
  //         id: "100",
  //         question:
  //           "Ký tự đặc biệt (wildcard) `?` trong shell Linux có tác dụng gì khi tìm kiếm hoặc chỉ định tập tin?",
  //         image: null,
  //         options: [
  //           "a. So khớp đại diện cho một ký tự đơn bất kỳ",
  //           "b. So khớp với nhiều ký tự tùy ý",
  //           "c. Đại diện cho phần bắt đầu của câu lệnh",
  //           "d. Đại diện cho phần kết thúc của chuỗi",
  //         ],
  //         correctIndex: 0,
  //       },
  //     ],
  //   },
  "gdqp-studocu": {
    name: "Giáo dục Quốc phòng - STUDOCU",
    durationMinutes: 180,
    data: [
      {
        question:
          "Nội dung GDQP học phần I là những vấn đề cơ bản về đường lối:",
        image: "null",
        options: [
          "A. Cách mạng của Đảng",
          "B. Quốc phòng và an ninh của Đảng Cộng sản Việt Nam",
          "C. Quốc phòng của Đảng",
          "D. Chiến tranh của Đảng",
        ],
        correctIndex: 1,
        id: "1",
      },
      {
        question:
          "Một trong những điều kiện để sinh viên được dự thi kết thúc học phần là có đủ:",
        image: "null",
        options: [
          "A. 80% thời gian học tập trên lớp",
          "B. 75% thời gian học tập trên lớp",
          "C. 90% thời gian học tập trên lớp",
          "D. 70% thời gian học tập trên lớp",
        ],
        correctIndex: 0,
        id: "2",
      },
      {
        question:
          "Nội dung giáo dục QP-AN học phần II là những vấn đề cơ bản về:",
        image: "null",
        options: [
          "A. Công tác xây dựng khu vực phòng thủ",
          "B. Công tác xây dựng thế trận chiến tranh",
          "C. Công tác xây dựng nền quốc phòng, an ninh",
          "D. Công tác quốc Phòng và an ninh",
        ],
        correctIndex: 3,
        id: "3",
      },
      {
        question:
          "Nội dung giáo dục QP-AN học phần III là những vấn đề cơ bản về:",
        image: "null",
        options: [
          "A. Các môn kỹ thuật, chiến thuật quốc phòng, an ninh",
          "B. Chiến thuật, kỹ thuật chiến đấu và đội ngũ đơn vị",
          "C. Quân sự chung",
          "D. Các môn chung về quân sự, an ninh và bắn súng tiểu liên AK",
        ],
        correctIndex: 2,
        id: "4",
      },
      {
        question:
          "Đối tượng được miễn học môn học giáo dục QPAN là học sinh, sinh viên:",
        image: "null",
        options: [
          "A. Có bằng tốt nghiệp sỹ quan quân đội, công an",
          "B. Đã hoàn thành nghĩa vụ quân sự",
          "C. Bị ốm đau, tai nạn đang điều trị tại bệnh viện",
          "D. Thuộc lực lượng dân quân tự vệ thường trực",
        ],
        correctIndex: 0,
        id: "5",
      },
      {
        question:
          "Phương pháp được sử dụng để nghiên cứu giáo dục quốc phòng- an ninh:",
        image: "null",
        options: [
          "A. Phương pháp nghiên cứu lý thuyết",
          "B. Phương pháp nghiên cứu tổng hợp",
          "C. Phương pháp nghiên cứu thực tế",
          "D. Phương pháp nghiên cứu giả thuyết",
        ],
        correctIndex: 0,
        id: "6",
      },
      {
        question:
          "Đối tượng được tạm hoãn môn học giáo dục QPAN là học sinh, sinh viên:",
        image: "null",
        options: [
          "A. Bị ốm đau, tai nạn, thai sản",
          "B. Thuộc dân quân cơ động của địa phương",
          "C. Thuộc lực lượng tự vệ của cơ quan",
          "D. Đã tham gia nghĩa vụ quân sự",
        ],
        correctIndex: 0,
        id: "7",
      },
      {
        question:
          "Một trong những đối tượng được miễn học môn học giáo dục quốc phòng - an ninh là học sinh, sinh viên:",
        image: "null",
        options: [
          "A. Là dân quân tự vệ",
          "B. Bị ốm đau, tai nạn",
          "C. Là người nước ngoài",
          "D. Đã tham gia nghĩa vụ quân sự",
        ],
        correctIndex: 2,
        id: "8",
      },
      {
        question:
          "Cơ sở phương pháp luận chung nhất của việc nghiên cứu giáo dục QP, AN là:",
        image: "null",
        options: [
          "A. Học thuyết Mác-Lênin và tư tưởng Hồ Chí Minh",
          "B. Chủ nghĩa Mác-Lênin và tư tưởng quân sư Hồ Chí Minh",
          "C. Triết học Mác-Lênin và tư tưởng Hồ Chí Minh",
          "D. Tư tưởng Hồ Chí Minh và đường lối, quan điểm của Đảng",
        ],
        correctIndex: 0,
        id: "9",
      },
      {
        question:
          "Trong nghiên cứu lĩnh hội các kiến thức, kỹ năng QPAN cần sử dụng kết hợpphương pháp dạy học:",
        image: "null",
        options: [
          "A. Lý thuyết và thực hành",
          "B. Kỹ thuật và chiến thuật",
          "C. Lý luận và thực tiễn",
          "D. Học tập và rèn luyện",
        ],
        correctIndex: 0,
        id: "10",
      },
      {
        question:
          "Theo quan điểm của chủ nghĩa Mác-Lênin, chiến tranh là một hiện tượng:",
        image: "null",
        options: [
          "A. Chính trị-xã hội",
          "B. Tự nhiên-xã hội",
          "C. Lịch sử-xã hội",
          "D. Lịch sử-tự nhiên",
        ],
        correctIndex: 0,
        id: "11",
      },
      {
        question: "Quân đội nhân dân Việt Nam mang bản chất:",
        image: "null",
        options: [
          "A. Giai cấp công nhân",
          "B. Của người nông dân",
          "C. Giai cấp công, nông",
          "D. Nhân dân lao động",
        ],
        correctIndex: 0,
        id: "12",
      },
      {
        question:
          "Theo quan điểm của chủ nghĩa Mác-Lê nin, chiến tranh là một hiện tượng:",
        image: "null",
        options: [
          "A. Nhất trí quân dân với lực lượng tiến bộ thế giới",
          "B. Gắn bó Hồng quân với nhân dân lao động",
          "C. Đoàn kết thống nhất quân đội với nhân dân",
          "D. Đoàn kết nhất trí nhân dân với quân đội",
        ],
        correctIndex: 2,
        id: "13",
      },
      {
        question:
          "Theo tư tưởng Hồ Chí Minh, chức năng của quân đội nhân dân Việt Nam là:",
        image: "null",
        options: [
          "A. Đội quân chiến đấu, đội quân công tác, đội quân lao động sản xuất",
          "B. Đội quân công tác, đội quân chiến đấu và đội quân xây dựng",
          "C. Đội quân chiến đấu, đội quân sản xuất, đội quân tuyên truyền",
          "D. Đội quân xây dựng, đội quân công tác, đội quân an ninh trật tự",
        ],
        correctIndex: 0,
        id: "14",
      },
      {
        question:
          "Quan điểm của chủ nghĩa Mác-Lênin khẳng định chiến tranh xuất hiện từ khi:",
        image: "null",
        options: [
          "A. Xuất hiện và tồn tại mâu thuẫn giữa các tập đoàn người",
          "B. Xuất hiện chế độ chiếm hữu tư nhân về tư liệu sản xuất",
          "C. Loài người xuất hiện mâu thuẫn trong quá trình sản xuất",
          "D. Thế giới xuất hiện các tôn giáo và mâu thuẫn trong xã hội",
        ],
        correctIndex: 1,
        id: "15",
      },
      {
        question:
          "Bản chất giai cấp của quân đội theo quan điểm chủ nghĩa Mác-Lênin là bản chất của:",
        image: "null",
        options: [
          "A. Giai cấp, nhà nước đã tổ chức, nuôi dưỡng và sử dụng quân đội đó",
          "B. Giai cấp, nhà nước tổ chức, nuôi dưỡng và huấn luyện quân đội đó",
          "C. Nhân dân lao động và giai cấp đang lãnh đạo đối với quân đội đó",
          "D. Nhà nước, đảng phái đã sinh ra, nuôi dưỡng và sử dụng quân đội đó",
        ],
        correctIndex: 0,
        id: "16",
      },
      {
        question:
          "Nguồn gốc sâu xa nảy sinh chiến tranh theo quan điểm chủ nghĩa Mác- Lênin là:",
        image: "null",
        options: [
          "A. Nguồn gốc kinh tế",
          "B. Nguồn gốc xã hội",
          "C. Nguồn gốc giai cấp",
          "D. Nguồn gốc chính trị",
        ],
        correctIndex: 0,
        id: "17",
      },
      {
        question:
          "Theo quan điểm của chủ nghĩa Mác-Lênin, bảo vệ Tổ quốc XHCN:",
        image: "null",
        options: [
          "A. Một tất yếu khách quan",
          "B. Nhiệm vụ thường xuyên",
          "C. Cấp thiết trước mắt",
          "D. Nhiệm vụ khách quan",
        ],
        correctIndex: 0,
        id: "18",
      },
      {
        question:
          "Câu nói của Lênin “giành chính quyền đã khó, nhưng giữ được chính quyền còn khó khăn hơn” thể hiện quan điểm về:",
        image: "null",
        options: [
          "A. Bảo vệ Tổ quốc XHCN",
          "B. Xây dựng Tổ quốc XHCN",
          "C. Giữ gìn Tổ quốc XHCN",
          "D. Củng cố chính quyền Xô-viết",
        ],
        correctIndex: 0,
        id: "19",
      },
      {
        question:
          "Chiến tranh là kết quả của những mối quan hệ giữa những tập đoàn người có lợi ích cơ bản đối lập nhau, được thể hiện dưới một hình thức đặc biệt, sử dụng một công cụ đặc biệt, đó là:",
        image: "null",
        options: [
          "A. Bạo lực vũ trang",
          "B. Lực lượng vũ trang",
          "C. Bạo lực tổng hợp",
          "D. Lực lượng quân sự",
        ],
        correctIndex: 0,
        id: "20",
      },
      {
        question:
          "Nguồn gốc trực tiếp nảy sinh chiến tranh theo quan điểm chủ nghĩa Mác-Lênin là:",
        image: "null",
        options: [
          "A. Nguồn gốc xã hội",
          "B. Nguồn gốc giai cấp",
          "C. Nguồn gốc mâu thuẫn",
          "D. Nguồn gốc chính trị",
        ],
        correctIndex: 0,
        id: "21",
      },
      {
        question:
          "Chủ tịch Hồ Chí Minh đã chỉ rõ tính chất xã hội của chiến tranh là:",
        image: "null",
        options: [
          "A. Chiến tranh chính nghĩa và chiến tranh phi nghĩa",
          "B. Chiến tranh đi ngược lại lịch sử phát triển của loài người",
          "C. Chiến tranh cách mạng và chiến tranh phản cách mạng",
          "D. Chiến tranh là hiện tượng lịch sử của xả hội loài người",
        ],
        correctIndex: 0,
        id: "22",
      },
      {
        question: "Thái độ của chúng ta đối với chiến tranh là:",
        image: "null",
        options: [
          "A. Ủng hộ chiến tranh chính nghĩa, phản đối chiến tranh phi nghĩa",
          "B. Phản đối chiến tranh quân sự, ủng hộ chiến tranh giải phóng",
          "C. Ủng hộ chiến tranh chống áp bức, phản đối chiến tranh xâm lược",
          "D. Phản đối chiến tranh phản cách mạng, ủng hộ chiến tranh cách mạng",
        ],
        correctIndex: 0,
        id: "23",
      },
      {
        question:
          "Tư tưởng Hồ Chí Minh xác định mục tiêu bảo vệ Tổ quốc Việt Nam XHCN là:",
        image: "null",
        options: [
          "A. Độc lập dân tộc và CNXH",
          "B. Độc lập tự do, thống nhất đất nước",
          "C. Chống xâm lược, bảo vệ Tổ quốc",
          "D. Tự do độc lập và CNXH",
        ],
        correctIndex: 0,
        id: "24",
      },
      {
        question:
          "Một trong những nhiệm vụ của Quân đội mà Chủ tịch Hồ Chí Minh khẳng định:",
        image: "null",
        options: [
          "A. Thiết thực tham gia lao động sản xuất góp phần xây dựng CNXH",
          "B. Tuyên truyền chính sách của Đảng, pháp luật Nhà nước cho nhân dân",
          "C. Giúp đỡ nhân dân sản xuất, xây dựng cuộc sống ấm no, hạnh phúc",
          "D. Làm nòng cốt phát triển kinh tế-xã hội cho địa phương nơi đóng quân",
        ],
        correctIndex: 0,
        id: "25",
      },
      {
        question:
          "Hồ Chí Minh khẳng định mục đích cuộc chiến tranh của dân ta chống thực dân Pháp xâm lược là:",
        image: "null",
        options: [
          "A. Bảo vệ độc lập, chủ quyền và thống nhất đất nước",
          "B. Bảo vệ nhân dân, bảo vệ chế độ, bảo vệ tổ quốc",
          "C. Bảo vệ đất nước và chống ách đô hộ của thực dân, đế quốc",
          "D. Bảo vệ tính mạng, tài sản của nhân dân, bảo vệ độc lập",
        ],
        correctIndex: 0,
        id: "26",
      },
      {
        question:
          "Quan điểm của chủ nghĩa Mác - Lê nin khẳng định một trong những nguồn gốc xuất hiện và tồn tại của chiến tranh là sự xuất hiện và tồn tại:",
        image: "null",
        options: [
          "A. Của các tôn giáo và tín ngưỡng",
          "B. Của giai cấp và đối kháng giai cấp",
          "C. Mâu thuẫn của các tập đoàn người",
          "D. Mâu thuẫn giữa các dân tộc",
        ],
        correctIndex: 1,
        id: "27",
      },
      {
        question:
          "Một trong những quan điểm cơ bản của chủ nghĩa Mác-Lê nin về bảo vệ Tổ quốc xã hội chủ nghĩa là:",
        image: "null",
        options: [
          "A. Lực lượng vũ trang lãnh đạo mọi mặt sự nghiệp bảo vệ Tổ quốc xã hội chủ",
          "B. Nhân dân lãnh đạo mọi mặt sự nghiệp bảo vệ Tổ quốc xã hội chủ nghĩa",
          "C. Đảng cộng sản lãnh đạo mọi mặt sự nghiệp bảo vệ Tổ quốc xã hội chủ nghĩa",
          "D. Nhà nước lãnh đạo mọi mặt sự nghiệp bảo vệ Tổ quốc xã hội chủ nghĩa",
        ],
        correctIndex: 2,
        id: "28",
      },
      {
        question: "Quan hệ của chiến tranh đối với chính trị:",
        image: "null",
        options: [
          "A. Chính trị chi phối toàn bộ nhưng không làm gián đoạn quá trình chiến tranh",
          "B. Chính trị chi phối toàn bộ quá trình và quyết định một thời đoạn của chiến tranh",
          "C. Chính trị là một bộ phận quyết định mục tiêu của toàn bộ cuộc chiến tranh",
          "D. Chính trị chi phối và quyết định toàn bộ tiến trình và kết cục của chiến tranh",
        ],
        correctIndex: 3,
        id: "29",
      },
      {
        question: "Hồ Chí Minh khẳng định sự ra đời của QĐND Việt Nam là một:",
        image: "null",
        options: [
          "A. Tất yếu có tính quy luật trong đấu tranh giai cấp, đấu tranh dân tộc ở Việt Nam",
          "B. Hiện tượng ngẫu nhiên trong quá trình cách mạng, giải phóng dân tộc Việt Nam",
          "C. Sự kiện trong lịch sử chống giặc ngoại xâm dựng nước và giữ nước ở Việt Nam",
          "D. Hiện tượng tự phát do đòi hỏi cấp thiết của chiến tranh cách mạng ở Việt Nam",
        ],
        correctIndex: 0,
        id: "30",
      },
      {
        question:
          "Về vị trí của nền QPTD, ANND, Đảng ta khẳng định: luôn luôn coi trọng quốc phòng, an ninh coi đó là:",
        image: "null",
        options: [
          "A. Nhiệm vụ chiến lược",
          "B. Nhiệm vụ quan trọng",
          "C. Nhiệm vụ hàng đầu",
          "D. Nhiệm vụ trọng tâm",
        ],
        correctIndex: 0,
        id: "31",
      },
      {
        question: "Hai nhiệm vụ chiến lược của cách mạng Việt Nam hiện nay là:",
        image: "null",
        options: [
          "A. Xây dựng CNXH và bảo vệ Tổ quốc XHCN",
          "B. Xây dựng phát triển kinh tế và bảo vệ vững chắc dộc lập dân tộc",
          "C. Bảo vệ tổ quốc XHCN và xây dựng CNXH",
          "D. Bảo vệ độc lập dân tộc và xây dựng thành công CNXH",
        ],
        correctIndex: 0,
        id: "32",
      },
      {
        question:
          "Một trong những đặc trưng của nền QPTD, ANND là nền quốc phòng, an ninh:",
        image: "null",
        options: [
          "A. Vì dân, của dân và do nhân dân tiến hành",
          "B. Bảo vệ quyền và lợi ích của nhân dân",
          "C. Mang tính giai cấp, nhân dân sâu sắc",
          "D. Do nhân dân xây dựng, mang tính nhân dân sâu sắc",
        ],
        correctIndex: 0,
        id: "33",
      },
      {
        question: "Sức mạnh của nền QPTD, ANND ở nước ta là:",
        image: "null",
        options: [
          "A. Sức mạnh của toàn dân tộc kết hợp với sức mạnh thời đại",
          "B. Sức mạnh do các yếu tố chính trị, kinh tế, văn hóa, khoa học",
          "C. Sức mạnh tổng hợp do nhiều lực lượng tạo thành",
          "D. Sức mạnh của cả hệ thống chính trị trong nước",
        ],
        correctIndex: 0,
        id: "34",
      },
      {
        question: "Một trong những nội dung xây dựng thế trận QPTD, ANND là:",
        image: "null",
        options: [
          "A. Tổ chức phòng thủ dân sự, kết hợp cải tạo địa hình với xây dựng hạ tầng",
          "B. Tổ chức phòng thủ quân sự, kết hợp với chủ động tiến công tiêu diệt địch",
          "C. Tổ chức phòng thủ dân sự, kết hợp với hệ thống điểm tựa vững chắc",
          "D. Tổ chức phòng thủ quân sự, kết hợp với các biện pháp chống địch tiến công",
        ],
        correctIndex: 0,
        id: "35",
      },
      {
        question: "Quá trình hiện đại hóa nền QPTD, ANND phải gắn liền với:",
        image: "null",
        options: [
          "A. Công nghiệp hóa, hiện đại hóa đất nước",
          "B. Tiềm lực khoa học công nghệ của nước ta",
          "C. Hiện đại hóa nền kinh tế nước nhà",
          "D. Hiện đại hóa quân sự, an ninh đất nước",
        ],
        correctIndex: 0,
        id: "36",
      },
      {
        question: "Mục đích xây dựng nền QPTD, ANND vững mạnh là để:",
        image: "null",
        options: [
          "A. Tạo thế chủ động cho sự nghiệp xây dựng và bảo vệ Tổ quốc",
          "B. Tạo ra cơ sở vật chất, nâng cao đời sống cho lực lượng vũ trang",
          "C. Tạo ra tiềm lực quân sự để phòng thủ, bảo vệ vững chắc Tổ quốc",
          "D. Tạo được môi trường hòa bình để phát triển kinh tế đất nước",
        ],
        correctIndex: 0,
        id: "37",
      },
      {
        question: "Để xây dựng nền QPTD, ANND hiện nay, chúng ta phải:",
        image: "null",
        options: [
          "A. Thường xuyên thực hiện giáo dục quốc phòng, an ninh",
          "B. Thường xuyên giáo dục ý thức trách nhiệm của mọi người",
          "C. Tăng cường vai trò của các tổ chức quần chúng",
          "D. Phát huy vai trò cùa các cơ quan đoàn thể và của công dân",
        ],
        correctIndex: 0,
        id: "38",
      },
      {
        question: "Lực lượng quốc phòng, an ninh của nền QPTD, ANND gồm có:",
        image: "null",
        options: [
          "A. Lực lượng toàn dân và lực lượng vũ trang nhân dân",
          "B. Lực lượng quân đội nhân dân và công an nhân dân",
          "C. Lực lượng toàn dân và lực lượng dự bị động viên",
          "D. Lực lượng chính trị và lực lượng quân sự, công an",
        ],
        correctIndex: 0,
        id: "39",
      },
      {
        question: "Một trong những đặc trưng của nền QPTD, ANND là:",
        image: "null",
        options: [
          "A. Nền quốc phòng toàn dân gắn chặt với nền an ninh nhân dân",
          "B. Nền quốc phòng toàn dân gắn chặt với, sự đoàn kết của toàn dân",
          "C. Nền quốc phòng, an ninh kết hợp truyền thống với hiện đại",
          "D. Nền quốc phòng, an ninh dân tộc kết hợp với sức mạnh thời đại",
        ],
        correctIndex: 0,
        id: "40",
      },
      {
        question:
          "Tiềm lực chính trị tinh thần trong nội dung xây dựng nền QPTD, ANND là khả năng về chính trị tinh thần:",
        image: "null",
        options: [
          "A. Có thể huy động được để thực hiện nhiệm vụ quốc phòng, an ninh",
          "B. Của xã hội để tự vệ chống lại mọi thủ đoạn kẻ thù xâm lược",
          "C. Của quân đội để thực hiện nhiệm vụ quốc phòng, an ninh",
          "D. Có thể huy động được trong nhân dân để chiến đấu, bảo vệ Tổ quốc",
        ],
        correctIndex: 0,
        id: "41",
      },
      {
        question: "Một trong những nội dung xây dựng thế trận QPTD, ANND là:",
        image: "null",
        options: [
          "A. Xây dựng khu vực phòng thủ tỉnh (thành phố)",
          "B. Phát triển lực lượng gắn với các vùng dân cư",
          "C. Xây dựng công trình quốc phòng, an ninh vững chắc",
          "D. Phát triển vùng dân cư gắn với các trận địa phòng thủ",
        ],
        correctIndex: 0,
        id: "42",
      },
      {
        question:
          "“Nâng cao ý thức, trách nhiệm công dân cho sinh viên trong xây dựng nền QPTD, ANND” là một trong những nội dung của:",
        image: "null",
        options: [
          "A. Biện pháp xây dựng nền quốc phòng toàn dân, an ninh nhân dân",
          "B. Xây dựng tiềm lực quốc phòng, an ninh ngày càng vững mạnh",
          "C. Nhiệm vụ xây dựng nền quốc phòng toàn dân, an ninh nhân dân",
          "D. Phương pháp xây dựng nền quốc phòng toàn dân, an ninh nhân dân",
        ],
        correctIndex: 0,
        id: "43",
      },
      {
        question:
          "“Nền QPTD, ANND chỉ có mục đích duy nhất là tự vệ chính đáng” là nội dung của:",
        image: "null",
        options: [
          "A. Đặc trưng nền quốc phòng toàn dân, an ninh nhân dân",
          "B. Khái niệm nền quốc phòng toàn dân, an ninh nhân dân",
          "C. Vị trí nền quốc phòng toàn dân, an ninh nhân dân",
          "D. Đặc điểm nền quốc phòng toàn dân, an ninh nhân dân",
        ],
        correctIndex: 0,
        id: "44",
      },
      {
        question: "Tiềm lực quốc phòng, an ninh là:",
        image: "null",
        options: [
          "A. Khả năng về nhân lực, vật lực, tài chính có thể huy động để thực hiện nhiệm vụ",
          "B. Khả năng về con người, của cải vật chất có thể huy động để thực hiện nhiệm vụ",
          "C. Khả năng về lực lượng, vũ khí trang bị có thể huy động phục vụ cho nhiệm vụ",
          "D. Khả năng về tài chính, phương tiện kỹ thuật có thể huy động thực hiện nhiệm",
        ],
        correctIndex: 0,
        id: "45",
      },
      {
        question:
          "“Phân vùng chiến lược về quốc phòng, an ninh kết hợp với vùng kinh tế trên cơ sở quy hoạch các vùng dân cư theo nguyên tắc bảo vệ đi đôi với xây dựng đất nước” là một nội dung của:",
        image: "null",
        options: [
          "A. Xây dựng thế trận quốc phòng toàn dân, an ninh nhân dân",
          "B. Biện pháp xây dưng nền quốc phòng toàn dân, an ninh nhân dân",
          "C. Nhiệm vụ xây dưng nền quốc phòng toàn dân, an ninh nhân dân",
          "D. Xây dựng tiềm lực kinh tế của quốc phòng toàn dân, an ninh nhân dân",
        ],
        correctIndex: 0,
        id: "46",
      },
      {
        question:
          "Tính cơ động của nền kinh tế đất nước trong mọi điều kiện hoàn cảnh là nội dung của xây dựng:",
        image: "null",
        options: [
          "A. Tiềm lực kinh tế của nền quốc phòng toàn dân, an ninh nhân dân",
          "B. Sức mạnh kinh tế của nền quốc phòng toàn dân, an ninh nhân dân",
          "C. Khả năng kinh tế của đất nước khi tiến hành chiến tranh xảy ra",
          "D. Điều kiện kinh tế của đất nước trong điều kiện chiến tranh",
        ],
        correctIndex: 0,
        id: "47",
      },
      {
        question:
          "Trong xây dưng tiềm lực quốc phòng, an ninh, tiềm lực tạo sức mạnh vật chất cho nền quốc phòng toàn dân, an ninh nhân dân là:",
        image: "null",
        options: [
          "A. Tiềm lực quân sự",
          "B. Tiềm lực khoa học",
          "C. Tiềm lực kinh tế",
          "D. Tiềm lực chính trị",
        ],
        correctIndex: 2,
        id: "48",
      },
      {
        question: "Thế trận quốc phòng, an ninh là:",
        image: "null",
        options: [
          "A. Sự tổ chức, bố trí lực lương, tiềm lực mọi mặt của đất nước và của toàn dân trên",
          "B. Sự sắp xếp, bố trí lực lượng, phương tiện, cơ sở vật chất, tài chính trên phạm vi",
          "C. Sự chuẩn bị toàn diện mọi mặt của đất nước từ trung ương đến các địa phương",
          "D. Sự chuẩn bị đầy đủ nhân lực, vật lực, tài chính, triển khai bố trí lực lượng, tổ",
        ],
        correctIndex: 0,
        id: "49",
      },
      {
        question:
          "“Số lượng, chất lượng đội ngũ cán bộ khoa học kỹ thuật, cơ sở vật chất kỹ thuật có thể huyđộng phục vụ cho QPAN và năng lực ứng dụng kết quả nghiên cứu khoa học có thể đáp ứng nhu cầu QPAN” là nội dung biểu hiện của:",
        image: "null",
        options: [
          "A. Tiềm lực khoa học, công nghệ của nền quốc phòng toàn dân, an ninh nhân dân",
          "B. Tiềm lực kinh tế, xã hội của nến quốc phòng toàn dân, an ninh nhân dân",
          "C. Tiềm lực kỹ thuật quân sự của nền quốc phòng toàn dân, an ninh nhân dân",
          "D. Tiềm lực khoa học quân sự của nền quốc phòng toàn dân, an ninh nhân dân",
        ],
        correctIndex: 0,
        id: "50",
      },
      {
        question:
          "Đối tượng của chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam XHCN là:",
        image: "null",
        options: [
          "A. Chủ nghĩa đế quốc và các thế lực phản động",
          "B. Chủ nghĩa đế quốc và bọn tội phạm",
          "C. Chủ nghĩa khủng bố và bọn phản động",
          "D. Các thế lực phản cách mạng và phản động",
        ],
        correctIndex: 0,
        id: "51",
      },
      {
        question: "Nếu xâm lược nước ta kẻ thù sẽ:",
        image: "null",
        options: [
          "A. Thực hiện đánh nhanh, thắng nhanh, kết hợp tiến công quân sự từ bên ngoài với",
          "B. Đánh đồng loạt các mục tiêu, trên từng khu vực và kết hợp với các biện pháp",
          "C. Thực hiện bao vây phong tỏa kinh tế, quân sự, vừa đánh vừa thăm dò phản ứng",
          "D. Đánh hủy diệt ngay từ đầu, đưa lực lượng đối lập lên nắm quyền, kết hợp với",
        ],
        correctIndex: 0,
        id: "52",
      },
      {
        question:
          "Tiến hành chiến tranh xâm lược nước ta, khó khăn cơ bản nhất của địch là:",
        image: "null",
        options: [
          "A. Phải đương đầu với một dân tộc có truyền thống kiên cường bất khuất chống",
          "B. Tiến hành một cuộc chiến tranh xâm lược, chiến tranh phi nghĩa sẽ bị toàn thế",
          "C. Phải tác chiến trong điều kiện khí hậu, thời tiết phức tạp, không thông thuộc địa",
          "D. Có nhiều khó khăn trong công tác đảm bảo hậu cần kỹ thuật, cơ động của các",
        ],
        correctIndex: 0,
        id: "53",
      },
      {
        question:
          "Một trong những đặc điểm của chiến tranh nhân dân bảo vệ Tổ quốc là:",
        image: "null",
        options: [
          "A. Hình thái đất nước được chuẩn bị sẵn sàng, thế trận quốc phòng, an ninh ngày",
          "B. Cả đất nước đã sẵn sàng, khu vực phòng thủ tỉnh, thành phố luôn luôn được",
          "C. Nền quốc phòng toàn dân, an ninh nhân dân đã được chuẩn bị từ thời bình và",
          "D. Thế trận quốc phòng, an ninh được xây dựng rộng khắp trên cả nước, từng địa",
        ],
        correctIndex: 0,
        id: "54",
      },
      {
        question:
          "Chiến tranh nhân dân bảo vệ tổ quốc là cuộc chiến tranh mang tính chất:",
        image: "null",
        options: [
          "A. Cách mạng, chống các thế lực phản cách mạng, thế lực thù địch",
          "B. Toàn diện, lấy quân sự làm trung tâm, lấy chính trị làm cơ sở",
          "C. Toàn diện, lấy quân sự làm trung tâm, lấy chính trị làm cơ sở",
          "D. Toàn dân, toàn diện, lấy lực lượng vũ trang làm nòng cốt",
        ],
        correctIndex: 3,
        id: "55",
      },
      {
        question:
          "Một trong những đặc điểm của chiến tranh nhân dân bảo vệ Tổ quốc là:",
        image: "null",
        options: [
          "A. Chiến tranh diễn ra khẩn trương, quyết liệt phức tạp ngay từ đầu và trong suốt",
          "B. Chiến tranh diễn ra ác liệt, phải đối phó với vũ khí công nghệ cao của địch ngay",
          "C. Chiến tranh diễn ra phức tap, phải đối đầu với lực lượng quân sự nhiều nước",
          "D. Chiến tranh diễn ra với quy mô lớn, diễn ra trên phạm vi cả nước rất quyết liệt",
        ],
        correctIndex: 0,
        id: "56",
      },
      {
        question:
          "“Kết hợp sức mạnh dân tộc với sức mạnh thời đại, phát huy tinh thần tự lực tự cường, tranh thủ sự giúp đỡ quốc tế, sự đồng tình, ủng hộ của nhân dân tiến bộ thế giới” là một trong những nội dung của:",
        image: "null",
        options: [
          "A. Quan điểm của Đảng trong chiến tranh nhân dân bảo vệ Tổ quốc",
          "B. Đặc điểm nổi bật trong chiến tranh nhân dân bảo vệ Tổ quốc",
          "C. Tính chất quan trọng của cuộc chiến tranh nhân dân bảo vệ tổ quốc",
          "D. Nội dung chủ yếu của chiến tranh nhân dân bảo vệ Tổ quốc",
        ],
        correctIndex: 0,
        id: "57",
      },
      {
        question:
          "Quan điểm của Đảng ta trong chiến tranh nhân dân BVTQ là phải tiến hành:",
        image: "null",
        options: [
          "A. Chiến tranh toàn diện, kết hợp chặt chẽ giữa đấu tranh quân sự, chính trị, ngoại",
          "B. Chiến tranh trên cả nước, trên mọi mặt trận, lấy thắng lợi quân sự là là yếu tố",
          "C. Cuộc chiến tranh toàn dân, đánh địch trên mọi mặt trận chính trị, quân sự, ngoại",
          "D. Cuộc chiến tranh chính nghĩa, tự vệ bằng sức mạnh của cả dân tộc để bảo vệ",
        ],
        correctIndex: 0,
        id: "58",
      },
      {
        question:
          "Tính hiện đại trong chiến tranh nhân dân bảo vệ tổ quốc ở Việt Nam là hiện đại về:",
        image: "null",
        options: [
          "A. Thế trận chính trị",
          "B. Thế trận quân sự",
          "C. Thế trận an ninh",
          "D. Thế trận lòng dân",
        ],
        correctIndex: 3,
        id: "59",
      },
      {
        question:
          "Để sẵn sàng tiến hành chiến tranh nhân dân bảo vệ Tổ quốc, đối với sinh viên trước tiên phải:",
        image: "null",
        options: [
          "A. Thường xuyên rèn luyện kỹ năng quân sự và sức khỏe",
          "B. Nhận thức đúng đắn về chiến tranh nhân dân bảo vệ Tổ quốc",
          "C. Nhận thức đúng đắn về tính chất xã hội của cuộc chiến tranh",
          "D. Luôn phát huy truyền thống chống ngoại xâm của ông cha ta",
        ],
        correctIndex: 1,
        id: "60",
      },
      {
        question:
          "Điểm mạnh cơ bản của địch khi tiến hành chiến tranh xâm lược nước ta là:",
        image: "null",
        options: [
          "A. Có ưu thế tuyệt đối về sức mạnh quân sự, kinh tế và khoa học, công nghệ",
          "B. Có vũ khí trang bị hiện đại, công nghệ tiên tiến, kỹ thuật quân sự hiện đại",
          "C. Quân số đông, vũ khí , trang bị kỹ thuật hiện đại, khoa học phát triển",
          "D. Khi tiến công, có sự cấu kết với bọn phản động trong nước gây bạo loạn",
        ],
        correctIndex: 0,
        id: "61",
      },
      {
        question:
          "Một trong những tính chất của chiến tranh nhân dân BVTQ là cuộc chiến tranh:",
        image: "null",
        options: [
          "A. Mang tính hiện đại",
          "B. Chống quân xâm lược",
          "C. Bảo vệ độc lập dân tộc",
          "D. Bảo vệ CNXH.",
        ],
        correctIndex: 0,
        id: "62",
      },
      {
        question:
          "Chiến tranh nhân dân bảo vệ Tổ quốc “là cuộc chiến tranh chính nghĩa, tự vệ cách mạng, nhằm bảo vệ độc lập tự do của dân tộc, bảo vệ độc lập chủ quyền, thống nhất toàn vẹn lãnh thổ của đất nước, bảo vệ Đảng, bảo vệ chế độ, bảo vệ nhân dân” là một trong những:",
        image: "null",
        options: [
          "A. Tính chất của chiến tranh nhân dân bảo vệ Tổ quốc",
          "B. Đặc trưng nền quốc phòng toàn dân, an ninh nhân dân",
          "C. Đặc điểm của chiến tranh nhân dân bảo vệ Tổ quốc",
          "D. Quan điểm về chiến tranh nhân dân bảo vệ Tổ quốc",
        ],
        correctIndex: 0,
        id: "63",
      },
      {
        question:
          "Muốn tiến hành chiến tranh nhân dân thắng lợi, chúng ta phải:",
        image: "null",
        options: [
          "A. Tổ chức thế trận chiến tranh nhân dân",
          "B. Tổ chức lực lượng toàn dân đánh giặc",
          "C. Tổ chức trận địa đánh giặc ở địa phương",
          "D. Tổ chức thế và lực khu vực phòng thủ",
        ],
        correctIndex: 0,
        id: "64",
      },
      {
        question:
          "Để tiến hành chiến tranh nhân dân bảo vệ tổ quốc, quan điểm của Đảng ta là phải chuẩn bị mọi mặt:",
        image: "null",
        options: [
          "A. Trên cả nước cũng như từng khu vực để đủ sức đánh lâu dài",
          "B. Đầy đủ cả tiềm lực kinh tế, quân sự, lực lượng để đánh thắng",
          "C. Chu đáo, toàn diện, rộng khắp để đủ sức trường kỳ đánh giặc",
          "D. Trên tất cả khu vực phòng thủ để đủ sức đánh giặc lâu dài",
        ],
        correctIndex: 0,
        id: "65",
      },
      {
        question: "Chiến tranh nhân dân bảo vệ Tổ quốc Việt Nam XHCN là cuộc:",
        image: "null",
        options: [
          "A. Chiến tranh chính nghĩa",
          "B. Chiến tranh phòng vệ",
          "C. Chiến tranh tự bảo vệ",
          "D. Chiến tranh chính đáng",
        ],
        correctIndex: 0,
        id: "66",
      },
      {
        question:
          "Lực lượng làm nòng cốt cho toàn dân đánh giặc ở địa phương là:",
        image: "null",
        options: [
          "A. Bộ đội địa phương và dân quân tự vệ",
          "B. Lực lượng bộ đội và công an nhân dân",
          "C. Bộ đội thường trực và dân quân tự vệ",
          "D. Bộ đội chủ lực và dân quân du kích",
        ],
        correctIndex: 0,
        id: "67",
      },
      {
        question:
          "Trong sự nghiệp bảo vệ Tổ quốc, lực lượng vũ trang nhân dân là lực lượng:",
        image: "null",
        options: [
          "A. Nòng cốt của nền quốc phòng toàn dân và chiến tranh nhân dân",
          "B. Chủ lực tiến hành chiến tranh nhân dân bảo vệ Tổ quốc",
          "C. Nòng cốt cho các lực lượng khác tiến hành chiến tranh",
          "D. Chủ yếu cho sự nghiệp xây dựng và bảo vệ Tổ quốc",
        ],
        correctIndex: 0,
        id: "68",
      },
      {
        question:
          "Kiên quyết đấu tranh làm thất bại mọi âm mưu, thủ đoạn “Diễn biến hòa bình”, bạo loạn lật đổ của kẻ thù là:",
        image: "null",
        options: [
          "A. Mục tiêu trước mắt của chiến tranh nhân dân bảo vệ Tổ quốc",
          "B. Nhiệm vụ trước mắt và lâu dài của cách mạng Việt Nam",
          "C. Mục đích của chiến tranh nhân dân bảo vệ Tổ quốc",
          "D. Nhiệm vụ cơ bản, thường xuyên của cách mạng nước ta",
        ],
        correctIndex: 0,
        id: "69",
      },
      {
        question:
          "Lực lượng làm nòng cốt cho toàn dân đánh giặc trên phạm vi cả nước là:",
        image: "null",
        options: [
          "A. Bộ đội chủ lực cùng lực lượng vũ trang địa phương",
          "B. Quân đội nhân dân và lực lượng vũ trang địa phương",
          "C. Bộ đội thường trực cùng công an và dân quân tự vệ",
          "D. Bộ đội chủ lực kết hợp với lực lượng địa phương",
        ],
        correctIndex: 0,
        id: "70",
      },
      {
        question: "Lực lượng vũ trang nhân dân Việt Nam gồm:",
        image: "null",
        options: [
          "A. Quân đội nhân dân, công an nhân dân, dân quân tự vệ",
          "B. Bộ đội thường trực, lực lượng công an, dân quân tự vệ",
          "C. Bộ đội chủ lực, bộ đội địa phương, dân quân tự vệ",
          "D. Bộ đội chủ lực, công an nhân dân, bộ đội biên phòng",
        ],
        correctIndex: 0,
        id: "71",
      },
      {
        question: "Ngày, tháng, năm thành lập Quân đội nhân dân Việt Nam:",
        image: "null",
        options: [
          "A. 22/12/1944",
          "B. 19/08/1945",
          "C. 20/12/1944",
          "D. 22/12/1945",
        ],
        correctIndex: 0,
        id: "72",
      },
      {
        question:
          "Đặc điểm thuận lợi trong xây dựng lực lượng vũ trang nhân dân là:",
        image: "null",
        options: [
          "A. Tiềm lực và vị thế của nước ta được tăng cường",
          "B. Quan hệ quốc tế ngày càng được mở rộng",
          "C. Hội nhập kinh tế quốc tế ngày càng sâu hơn",
          "D. Kinh tế vẫn tiếp tục tăng trưởng ổn định",
        ],
        correctIndex: 0,
        id: "73",
      },
      {
        question:
          "Nguyên tắc lãnh đạo của Đảng đối với lực lượng vũ trang nhân dân:",
        image: "null",
        options: [
          "A. Tuyệt đối, trực tiếp về mọi mặt",
          "B. Tuyệt đối, trực tiếp và toàn diện",
          "C. Trực tiếp, tuyệt đối về mọi mặt",
          "D. Trực tiếp, toàn diện mọi lĩnh vực",
        ],
        correctIndex: 0,
        id: "74",
      },
      {
        question: "Luật Dân quân tự vệ được ban hành:",
        image: "null",
        options: ["A. Năm 2020", "B. Năm 2018", "C. Năm 2019", "D. Năm 2017"],
        correctIndex: 0,
        id: "75",
      },
      {
        question:
          "Một trong những phương hướng xây dựng lực LLVTND là xây dựng:",
        image: "null",
        options: [
          "A. Quân đội nhân dân cách mạng chính quy, tinh nhuệ, từng bước hiện đại",
          "B. Lực lượng vũ trang vững mạnh toàn diện, luôn luôn sẵn sàng chiến đấu",
          "C. Quân đội cách mạng, chính qui, đoàn kết, thống nhất, ngày càng hiện đại",
          "D. Quân đội chính qui, hiện đại, tinh nhuệ, luôn luôn sẵn sàng chiến đấu cao",
        ],
        correctIndex: 0,
        id: "76",
      },
      {
        question: "Phương hướng xây dựng lực lượng dự bị động viên:",
        image: "null",
        options: [
          "A. Hùng hậu, được huấn luyện và quản lý tốt, đảm bảo khi cần động viên nhanh",
          "B. Có số lượng đông đảo, chất lượng ngày càng cao, huấn luyện thường xuyên",
          "C. Lực lượng dự bị hùng hậu, luôn trong tư thế sẵn sàng động viên nhanh theo kế",
          "D. Hùng hậu, vững mạnh, được nâng cao chất lượng huấn luyện và sẵn sàng chiến",
        ],
        correctIndex: 0,
        id: "77",
      },
      {
        question:
          "Để xây dựng lực lượng vũ trang nhân dân ngày càng hùng mạnh, chúng ta phải:",
        image: "null",
        options: [
          "A. Từng bước giải quyết yêu cầu về vũ khí, trang bị kỹ thuật của lực lượng vũ",
          "B. Nhanh chóng giải quyết yêu cầu về trang bị, vật chất cho lực lượng vũ trang",
          "C. Từng bước bảo đảm hậu cần, kỹ thuật, phương tiện hiện đại cho quân đội",
          "D. Tích cực đổi mới, kịp thời bổ sung đầy đủ vũ khí kỹ thuật cho lực lượng vũ",
        ],
        correctIndex: 0,
        id: "78",
      },
      {
        question:
          "“Bảo đảm lực lượng vũ trang nhân dân luôn trong tư thế sẵn sàng chiến đấu và chiến đấu thắng lợi” là một quan điểm, nguyên tắc xây dựng lực lượng vũ trang nhân dân của Đảng ta, quan điểm nguyên tắc này phản ánh:",
        image: "null",
        options: [
          "A. Chức năng, nhiệm vụ cơ bản, thường xuyên của lực lượng vũ trang nhân dân",
          "B. Tính chủ động đối phó kịp thời với kẻ địch đang luôn tìm cách phá hoại ta",
          "C. Chức năng, nhiệm vụ chủ yếu thường xuyên của lực lượng vũ trang nhân dân",
          "D. Yêu cầu nhiệm vụ thường xuyên của lực lượng vũ trang nhân dân",
        ],
        correctIndex: 0,
        id: "79",
      },
      {
        question:
          "Đảng Cộng sản Việt Nam lãnh đạo “tuyệt đối” lực lượng vũ trang nhân dân Việt nam được thể hiện:",
        image: "null",
        options: [
          "A. Đảng không nhường, hoặc chia sẻ quyền lãnh đạo cho bất cứ giai cấp, lực",
          "B. Đảng không chia quyền lãnh đạo lực lượng vũ trang cho bất cứ ai trong thời",
          "C. Đảng chia sẻ quyền lãnh đạo lực lượng vũ trang cho giai cấp khác khi đất nước",
          "D. Đảng sẽ nhường quyền lãnh đạo lực lượng vũ trang cho đảng phái khác khi có",
        ],
        correctIndex: 0,
        id: "80",
      },
      {
        question:
          "Lực lượng vũ trang nhân dân trong bảo vệ Tổ quốc có vị trí là lực lượng:",
        image: "null",
        options: [
          "A. Nòng cốt của quốc phòng toàn dân, an ninh nhân dân và chiến tranh nhân dân",
          "B. Xung kích trong các hoạt động quân sự, an ninh và quyết định trong chiến tranh",
          "C. Chủ yếu của sự nghiệp bảo vệ tổ quốc, nòng cốt trong xây dựng đất nước",
          "D. Nòng cốt quyết định sức mạnh QPAN của ta trong thời bình",
        ],
        correctIndex: 0,
        id: "81",
      },
      {
        question: "Ngày, tháng, năm thành lập Dân quân tự vệ Việt Nam:",
        image: "null",
        options: [
          "A. 28/3/1935",
          "B. 30/4/1975",
          "C. 28/3/1930",
          "D. 19/8/1945",
        ],
        correctIndex: 0,
        id: "82",
      },
      {
        question: "Quan điểm của Đảng về xây dựng lực lượng vũ trang nhân dân:",
        image: "null",
        options: [
          "A. Tự lực, tự cường xây dựng lực lượng vũ trang nhân dân",
          "B. Phát huy nội lực, tự chủ xây dựng lực lượng vũ trang nhân dân",
          "C. Độc lập, dựa vào sức mình để xây dựng lực lượng vũ trang nhân dân",
          "D. Phát huy tự chủ, tự lực xây dựng lực lượng vũ trang nhân dân",
        ],
        correctIndex: 0,
        id: "83",
      },
      {
        question: "Dân quân tự vệ Việt nam là:",
        image: "null",
        options: [
          "A. Một bộ phận quan trọng trong lực lượng vũ trang địa phương",
          "B. Thành phần quan trọng của ba thứ quân trong lực lượng vũ trang",
          "C. Một bộ phận cơ bản nhất của lực lượng vũ trang nhân dân",
          "D. Lực lượng chiến đấu thường xuyên trên mặt trận quân sự",
        ],
        correctIndex: 0,
        id: "84",
      },
      {
        question:
          "Lực lượng được Chủ tịch Hồ Chí Minh đánh giá “…là lực lượng vô địch, là bức tường sắt của Tổ quốc…” đó là:",
        image: "null",
        options: [
          "A. Lực lượng dân quân tự vệ",
          "B. Lực lượng vũ trang quần chúng",
          "C. Lực lượng vũ trang địa phương",
          "D. Lực lượng vũ trang tại chỗ",
        ],
        correctIndex: 0,
        id: "85",
      },
      {
        question:
          "Quan điểm, nguyên tắc cơ bản nhất trong xây dựng lực lượng vũ trang nhân dân là:",
        image: "null",
        options: [
          "A. Giữ vững và tăng cường sự lãnh đạo của Đảng đối với lực lượng vũ trang",
          "B. Bảo đảm cho lực lượng vũ trang có lòng trung thành với Tổ quốc",
          "C. Lực lượng vũ trang nhân dân phải luôn trung với Đảng, hiếu với dân",
          "D. Xây dựng lực lượng vũ trang tang cường bản chất giai cấp công nhân",
        ],
        correctIndex: 0,
        id: "86",
      },
      {
        question: "Ngày, tháng, năm thành lập Công an nhân dân Việt Nam:",
        image: "null",
        options: [
          "A. 19/8/1945",
          "B. 19/8/1944",
          "C. 22/12/1945",
          "D. 20/12/1944",
        ],
        correctIndex: 0,
        id: "87",
      },
      {
        question:
          "“Tổ chức các đơn vị phải gọn, mạnh, cơ động nhanh, có sức chiến đấu cao” là biện pháp chấn chỉnh tổ chức biên chế lực lượng vũ trang đối với:",
        image: "null",
        options: [
          "A. Bộ đội chủ lực",
          "B. Bộ đội địa phương",
          "C. Bộ đội binh chủng",
          "D. Bộ đội cơ động",
        ],
        correctIndex: 0,
        id: "88",
      },
      {
        question:
          "Phong trào tăng gia sản xuất của các đơn vị Quân đội nhân dân Việt Nam đã phản ánh thường xuyên chức năng:",
        image: "null",
        options: [
          "A. Đội quân sản xuất",
          "B. Đội quân xây dựng",
          "C. Đội quân tăng gia",
          "D. Đội quân lao động",
        ],
        correctIndex: 0,
        id: "89",
      },
      {
        question:
          "Một trong ba bộ phận của lực lượng vũ trang nhân dân Việt Nam là:",
        image: "null",
        options: [
          "A. Dân quân tự vệ",
          "B. Dân phòng",
          "C. Thanh niên xung kích",
          "D. Bảo vệ khu phố",
        ],
        correctIndex: 0,
        id: "90",
      },
      {
        question:
          "Quốc phòng là công việc giữ nước của một quốc gia, nhằm mục đích:",
        image: "null",
        options: [
          "A. Bảo vệ vững chắc độc lập, chủ quyền và toàn vẹn lãnh thổ, tạo môi trường",
          "B. Bảo vệ vững chắc Tổ quốc, bảo vệ tính mạng và tài sản của nhân dân, bảo vệ",
          "C. Bảo vệ chế độ XHCN, bảo vệ lợi ích của giai cấp công nhân và nhân dân lao",
          "D. Bảo vệ chính quyền, chống lại mọi âm mưu thủ đoạn chống phá của chủ nghĩa",
        ],
        correctIndex: 0,
        id: "91",
      },
      {
        question: "Hoạt động an ninh của một quốc gia là để bảo đảm:",
        image: "null",
        options: [
          "A. Đất nước trạng thái ổn định an toàn, không có dấu hiệu nguy hiểm đe dọa sự tồn",
          "B. Đất nước ổn định, bình yên, tính mạng và tài sản nhân dân được bảo vệ, xã hội",
          "C. Đất nước an toàn, xã hội trật tự không bị rối loạn, mọi người được sống bình",
          "D. Đất nước thanh bình, xã hội có trật tự kỷ cương, mọi người được an toàn, xã hội",
        ],
        correctIndex: 0,
        id: "92",
      },
      {
        question:
          "Kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN ở nước ta hiện nay là:",
        image: "null",
        options: [
          "A. Hoạt động tích cực, chủ động của Nhà nước và nhân dân trong việc gắn kết chặt",
          "B. Hành động của toàn dân dưới sự lãnh đạo của Đảng thực hiện thống nhất các",
          "C. Hoạt động tích cực của toàn Đảng, toàn quân và toàn dân thực hiện trên phạm vi",
          "D. Việc làm một cách chủ động của nhà nước điều hành thực hiện thống nhất, chặt",
        ],
        correctIndex: 0,
        id: "93",
      },
      {
        question:
          "Tác động tích cực của quốc phòng, an ninh đối với kinh tế là:",
        image: "null",
        options: [
          "A. Tạo môi trường hòa bình, ổn định tạo điều kiện thuận lợi cho kinh tế phát triển",
          "B. Tiêu thụ nhiều sản phẩm của kinh tế, tạo điều kiện kích thích tăng trưởng kinh",
          "C. Tiêu dùng của quốc phòng, an ninh sẽ là thị trường cho kinh tế tiêu thụ sản",
          "D. Lực lượng thực hiện nghĩa vụ quân sự, khi hoàn thành sẽ là nguồn lao động tốt",
        ],
        correctIndex: 0,
        id: "94",
      },
      {
        question:
          "Trong giai đoạn hiện nay, chúng ta phải kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN là để:",
        image: "null",
        options: [
          "A. Thực hiện thắng lợi hai nhiệm vụ chiến lược",
          "B. Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước",
          "C. Bảo vệ mọi thành quả cách mạng đã đạt được",
          "D. Giữ vững hòa bình, bảo vệ cuộc sống nhân dân",
        ],
        correctIndex: 0,
        id: "95",
      },
      {
        question: "Kinh tế quyết định đến quốc phòng, an ninh, trong đó có:",
        image: "null",
        options: [
          "A. Quyết định đến việc cung cấp số lượng, chất lượng nguồn nhân lực cho quốc",
          "B. Cung cấp cơ sở vật chất, vũ khí, trang bị chiến đấu cho các lực lượng vũ trang",
          "C. Bảo đảm đầy đủ cơ sở vật chất kỹ thuật cho mọi hoạt động của lực lượng vũ",
          "D. Quyết định việc tổ chức khu vực phòng thủ, cơ sở vật chất kỹ thuật cho quân",
        ],
        correctIndex: 0,
        id: "96",
      },
      {
        question:
          "Thực hiện kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN, chúng ta phải thực hiện biện pháp:",
        image: "null",
        options: [
          "A. Xây dựng chiến lược tổng thể kết hợp phát triển kinh tế-xã hội với tăng cường",
          "B. Mở rộng quan hệ đối ngoại, hợp tác quốc tế về kinh tế, chính trị, văn hóa, khoa",
          "C. Tổ chức biên chế và bố trí lực lượng vũ trang phải phù hợp với điều kiện kinh tế",
          "D. Coi trọng giáo dục bồi dưỡng nhân lực, đào tạo nhân tài của đất nước, đáp ứng",
        ],
        correctIndex: 0,
        id: "97",
      },
      {
        question:
          "Ông cha ta xưa kia đã thực hiện kế sách “động vi binh, tĩnh vi dân” nghĩa là:",
        image: "null",
        options: [
          "A. Khi có chiến tranh là người lính chiến đấu, đất nước hòa bình là người dân phát",
          "B. Khi đất nước bình yên người dân luôn làm người lính sẵn sàng chiến đấu",
          "C. Khi đất nước có loạn người lính cũng làm người dân phát triển kinh tế",
          "D. Khi đất nước chiến tranh hoặc hòa bình mọi người đều phải làm người dân và",
        ],
        correctIndex: 0,
        id: "98",
      },
      {
        question:
          "Kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN trong phát triển các vùng lãnh thổ cần phải quan tâm chỉ đạo:",
        image: "null",
        options: [
          "A. Kết hợp chặt chẽ giữa phát triển kinh tế xã hội với xây dựng lực lượng, thế trận",
          "B. Kết hợp chặt chẽ giữa phát triển kinh tế xã hội với xây dựng lực lượng vũ trang,",
          "C. Kết hợp chặt chẽ giữa phát triển công nghiệp quốc phòng với xây dựng thế trận",
          "D. Kết hợp chặt chẽ giữa phát triển kinh tế xã hội với xây dựng các tổ chức chính",
        ],
        correctIndex: 0,
        id: "99",
      },
      {
        question:
          "Kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN trong công nghiệp, cần chú trọng:",
        image: "null",
        options: [
          "A. Những ngành có tính lưỡng dụng",
          "B. Phát triển đồng bộ các ngành",
          "C. Những ngành công nghệ cao",
          "D. Phát triển các ngành xuất khẩu",
        ],
        correctIndex: 0,
        id: "100",
      },
      {
        question:
          "Kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN đối với nước ta là:",
        image: "null",
        options: [
          "A. Một tất yếu",
          "B. Rất cần thiết",
          "C. Một yêu cầu",
          "D. Rất quan trọng",
        ],
        correctIndex: 0,
        id: "101",
      },
      {
        question:
          "Ông cha ta đã thể hiện kết hợp kinh tế với quốc phòng bằng kế sách:",
        image: "null",
        options: [
          "A. Ngụ binh ư nông",
          "B. Ngụ nông ư binh",
          "C. Nông binh cư ngụ",
          "D. Ngụ binh công nông",
        ],
        correctIndex: 0,
        id: "102",
      },
      {
        question:
          "Kinh tế, quốc phòng, an ninh là ba mặt hoạt động cơ bản nhất của một quốc gia, mỗi lĩnh vực có mục đích, cách thức hoạt động riêng và chịu sự chi phối của:",
        image: "null",
        options: [
          "A. Hệ thống quy luật riêng",
          "B. hệ thống quy tắc riêng",
          "C. Hệ thống quy luật chung",
          "D. Hệ thống pháp quy chung",
        ],
        correctIndex: 0,
        id: "103",
      },
      {
        question:
          "Kết hợp phát triển kinh tế với củng cố quốc phòng, an ninh ở Việt Nam đã có:",
        image: "null",
        options: [
          "A. Từ lâu đời",
          "B. Thời phong kiến",
          "C. Khi chống Pháp",
          "D. Thời chống Mỹ",
        ],
        correctIndex: 0,
        id: "104",
      },
      {
        question: "Đối với vùng kinh tế trọng điểm, hiện nay nước ta xác định:",
        image: "null",
        options: [
          "A. 4 vùng kinh tế trọng điểm",
          "B. 3 vùng kinh tế trọng điểm",
          "C. 5 vùng vùng kinh tế",
          "D. 6 vùng kinh tế trọng điểm",
        ],
        correctIndex: 0,
        id: "105",
      },
      {
        question:
          "Trên thế giới việc kết hợp kinh tế với quốc phòng, an ninh được thực hiện ở:",
        image: "null",
        options: [
          "A. Tất cả các nước",
          "B. Những nước nghèo",
          "C. Các nước phát triển",
          "D. Những nước giàu",
        ],
        correctIndex: 0,
        id: "106",
      },
      {
        question:
          "Trong kháng chiến chống Mỹ, việc kết hợp phát triển kinh tế-xã hội với tăng cường củng cố QPAN ở nước ta đã thể hiện trong việc xác định:",
        image: "null",
        options: [
          "A. Miền Bắc là hậu phương, miền Nam là tiền tuyến",
          "B. Miền Bắc là căn cứ, miền Nam là chiến trường",
          "C. Miền Bắc xây dựng, miền Nam chiến đấu",
          "D. Miền Bắc chống Mỹ, miền Nam diệt ngụy",
        ],
        correctIndex: 0,
        id: "107",
      },
      {
        question:
          "Một trong những đặc điểm đối với vùng kinh tế trọng điểm là:",
        image: "null",
        options: [
          "A. Mật độ dân cư, tính chất đô thị hóa cao",
          "B. Tính chất phức tap bởi đô thị hóa cao",
          "C. Dân cư đông đúc, an ninh phức tạp",
          "D. Dân số đông, đô thị phát triển nhanh",
        ],
        correctIndex: 0,
        id: "108",
      },
      {
        question: "Kinh tế quyết định đến QPAN, trong đó có:",
        image: "null",
        options: [
          "A. Quyết định việc tổ chức khu vực phòng thủ, cơ sở vật chất kỹ thuật cho quân",
          "B. Cung cấp cơ sở vật chất, vũ khí, trang bị chiến đấu cho các lực lượng vũ trang",
          "C. Bảo đảm đầy đủ cơ sở vật chất kỹ thuật cho mọi hoạt động của lực lượng vũ",
          "D. Quyết định đến việc cung cấp số lượng, chất lượng nguồn nhân lực cho quốc",
        ],
        correctIndex: 3,
        id: "109",
      },
      {
        question:
          "Chủ trương của Đảng ta đã từng thực hiện trong kháng chiến chống Pháp về kết hợp kinh tế với quốc phòng, an ninh là:",
        image: "null",
        options: [
          "A. Vừa kháng chiến vừa kiến quốc",
          "B. Kết hợp chiến đấu với xây dựng",
          "C. Kết hợp sản xuất với thực hành tiết kiệm",
          "D. Vừa xây dựng làng xã vừa kháng chiến",
        ],
        correctIndex: 0,
        id: "110",
      },
      {
        question:
          "Trong lịch sử, dân tộc Việt Nam luôn bị các thế lực ngoại xâm nhòm ngó, xâm lược vì Việt Nam có:",
        image: "null",
        options: [
          "A. Vị trí địa lý thuận lợi",
          "B. Nhiều loại khoáng sản",
          "C. Nhiều phong cảnh đẹp",
          "D. Truyền thống quý báu",
        ],
        correctIndex: 0,
        id: "111",
      },
      {
        question: "An Dương Vương thành lập nhà nước Âu Lạc, đã dời đô về:",
        image: "null",
        options: ["A. Cổ Loa", "B. Hoa Lư", "C. Thăng Long", "D. Lam Sơn"],
        correctIndex: 0,
        id: "112",
      },
      {
        question:
          "Một trong những cơ sở hình thành nghệ thuật quân sự Việt Nam là:",
        image: "null",
        options: [
          "A. Truyền thống đánh giặc của tổ tiên",
          "B. Nghệ thuật quân sự của các nước láng giềng",
          "C. Đấu tranh giai cấp của chủ nghĩa Mác-Lênin",
          "D. Kinh nghiệm các cuộc chiến tranh trong khu vực",
        ],
        correctIndex: 0,
        id: "113",
      },
      {
        question: "Chiến dịch nào sau đây là chiến dịch phản công?",
        image: "null",
        options: [
          "A. Chiến dịch Việt Bắc - Thu Đông 1947",
          "B. Chiến dịch Quảng Trị 1972",
          "C. Chiến dịch Điện Biên Phủ 1954",
          "D. Chiến dịch Tây Nguyên 1975",
        ],
        correctIndex: 0,
        id: "114",
      },
      {
        question:
          "“Mở đầu và kết thúc chiến tranh đúng lúc” là một trong những nội dung của:",
        image: "null",
        options: [
          "A. Chiến lược quân sự",
          "B. Chiến dịch quân sự",
          "C. Nghệ thuật chiến dịch",
          "D. Nghệ thuật chiến lược",
        ],
        correctIndex: 0,
        id: "115",
      },
      {
        question:
          "Đảng ta đã từng có một tư duy và nhận định chính xác trong đánh giá kẻ thù:",
        image: "null",
        options: [
          "A. Mỹ giàu nhưng không mạnh",
          "B. Mỹ rất giàu và rất mạnh",
          "C. Mỹ tuy giàu nhưng rất yếu",
          "D. Mỹ không giàu nhưng rất mạnh",
        ],
        correctIndex: 0,
        id: "116",
      },
      {
        question:
          "Một trong những bài học kinh nghiệm về nghệ thuật quân sự được vận dụng vào sự nghiệp bảo vệ Tổ quốc trong thời kỳ mới là:",
        image: "null",
        options: [
          "A. Nghệ thuật quân sự toàn dân đánh giặc",
          "B. Nghệ thuật quân sự chiến tranh toàn dân",
          "C. Nghệ thuật quân sự đánh giặc toàn diện",
          "D.Nghệ thuật quân sự cả nước đánh giặc",
        ],
        correctIndex: 0,
        id: "117",
      },
      {
        question:
          "Trận đánh điển hình về kết hợp chặt chẽ hai hình thức tác chiến phòng ngự và phản công trên cả quy mô chiến lược và chiến dịch thời nhà Lý chống quân Tống là:",
        image: "null",
        options: [
          "A. Trận phòng ngự Như Nguyệt",
          "B. Trận phản công Chi Lăng",
          "C. Trận phản công Ngọc Hồi",
          "D. Trận phòng ngự Đống Đa",
        ],
        correctIndex: 0,
        id: "118",
      },
      {
        question:
          "“Chiến tranh nhân dân kết hợp giữa địa phương với các binh đoàn chủ lực, kết hợp chặt chẽ tiến công địch bằng hai lực lượng, bằng ba mũi giáp công, trên cả ba vùng chiến lược” là nội dung của:",
        image: "null",
        options: [
          "A. Phương thức tiến hành chiến tranh",
          "B. Phương pháp tác chiến chiến lược",
          "C. Phương thức tác chiến chiến dịch",
          "D. Phương pháp tiến hành chiến đấu",
        ],
        correctIndex: 0,
        id: "119",
      },
      {
        question:
          "Một nội dung của chiến lược quân sự mang tính nghệ thuật cao trong chỉ đạo chiến tranh của Đảng ta:",
        image: "null",
        options: [
          "A. Mở đầu và kết thúc chiến tranh đúng lúc",
          "B. Đánh chắc thắng trận mở đầu chiến dịch",
          "C. Vận dụng các hình thức chiến thuật hợp lý",
          "D. Phát triển cách đánh hiệp đồng binh chủng",
        ],
        correctIndex: 0,
        id: "120",
      },
      {
        question:
          "Một trong những bài học kinh nghiệm về nghệ thuật quân sự Việt Nam được vận dụng vào sự nghiệp bảo vệ Tổ quốc hiện nay là:",
        image: "null",
        options: [
          "A. Tích cực phòng ngự và chủ động phản công",
          "A. Tích cực phòng ngự và chủ động phản công",
          "C. Quán triệt tư tưởng tích cực phòng thủ",
          "D. Tích cực tiến công kết hợp với phòng ngự",
        ],
        correctIndex: 2,
        id: "121",
      },
      {
        question:
          "Lý luận và thực tiễn về chuẩn bị, thực hành chiến dịch và các hoạt động tác chiến tương đương là:",
        image: "null",
        options: [
          "A. Nghệ thuật chiến dịch",
          "B. Nghệ thuật chiến đấu",
          "C. Nghệ thuật đánh giặc",
          "D. Nghệ thuật tác chiến",
        ],
        correctIndex: 0,
        id: "122",
      },
      {
        question:
          "Để bảo vệ được độc lập, cuộc sống và nền văn hóa của mình, ông cha ta chỉ có con đường duy nhất là:",
        image: "null",
        options: [
          "A. Đoàn kết đứng lên đánh giặc, giữ nước",
          "B. Phất cờ khởi nghĩa đánh giặc ngoại xâm",
          "C. Đoàn kết tướng sỹ, đứng lên đánh giặc",
          "D. Kêu gọi nhân dân, phất cờ khởi nghĩa",
        ],
        correctIndex: 0,
        id: "123",
      },
      {
        question:
          "Triều đại phong kiến đã tiến hành cuộc kháng chiến chống Tống lần thứ hai giành thắng lợi:",
        image: "null",
        options: ["A. Nhà Lý", "B. Nhà Lê", "C. Nhà Trần", "D. Nhà Hồ"],
        correctIndex: 0,
        id: "124",
      },
      {
        question:
          "Chiến dịch giành thắng lợi, kết thúc chiến tranh chống Pháp là:",
        image: "null",
        options: [
          "A. Chiến dịch Điện Biên Phủ",
          "B. Chiến dịch Biên giới",
          "C. Chiến dịch Đông xuân",
          "D. Chiến dịch Tây Bắc",
        ],
        correctIndex: 0,
        id: "125",
      },
      {
        question: "Khởi nghĩa của Hai Bà Trưng diễn ra vào:",
        image: "null",
        options: [
          "A. Mùa xuân năm 40 sau Công nguyên",
          "B. Mùa xuân năm 40 trước Công nguyên",
          "C. Mùa hè năm 40 sau Công nguyên",
          "D. Mùa hè năm 40 trước Công nguyên",
        ],
        correctIndex: 0,
        id: "126",
      },
      {
        question:
          "Cuộc kháng chiến chống Tống lần thứ nhất thắng lợi do Triều đại phong kiến:",
        image: "null",
        options: [
          "A. Nhà Tiền Lê tiến hành",
          "B. Nhà Lý tiến hành",
          "C. Nhà Đinh tiến hành",
          "D. Nhà Hồ tiến hành",
        ],
        correctIndex: 0,
        id: "127",
      },
      {
        question: "Lý Thái Tổ đã ban chiếu dời đô từ Hoa Lư vế Thăng Long vào:",
        image: "null",
        options: ["A. Năm 1010", "B. Năm 1110", "C. Năm 1012", "D. Năm 1210"],
        correctIndex: 0,
        id: "128",
      },
      {
        question:
          "Nghệ thuật tiến hành chiến tranh nhân dân, toàn dân đánh giặc ở nước ta có từ thời:",
        image: "null",
        options: [
          "A. Tổ tiên ta đánh giặc",
          "B. Chống giặc Nguyên",
          "C. Chống giặc Minh",
          "D. Chống giặc Thanh",
        ],
        correctIndex: 0,
        id: "129",
      },
      {
        question:
          "Hội nghị Diên Hồng xây dựng quyết tâm của dân tộc ta chống lại xâm lược của:",
        image: "null",
        options: [
          "A. Quân Nguyên – Mông",
          "B. Quân Tống",
          "C. Quân Mãn Thanh",
          "D. Quân Minh",
        ],
        correctIndex: 0,
        id: "130",
      },
      {
        question: "Quần đảo Trường Sa là huyện đảo thuộc tỉnh:",
        image: "null",
        options: [
          "A. Khánh Hòa",
          "B. Phú Yên",
          "C. Quảng Ngãi",
          "D. Bà Rịa - Vũng Tàu",
        ],
        correctIndex: 0,
        id: "131",
      },
      {
        question: "Biên giới quốc gia của Việt Nam là:",
        image: "null",
        options: [
          "A. Đường và mặt phẳng thẳng đứng",
          "B. Đường và mặt phẳng nằm ngang",
          "C. Hệ thống các tọa độ được xác định",
          "D. Hệ thống các đường và mặt phẳng",
        ],
        correctIndex: 0,
        id: "132",
      },
      {
        question:
          "“Xây dựng, quản lý, bảo vệ biên giới quốc gia, khu vực biên giới là sự nghiệp của toàn dân do Nhà nước thống nhất quản lý” được quy định trong:",
        image: "null",
        options: [
          "A. Luật Biên giới.",
          "B. Luật Quốc phòng",
          "C. Luật Nghĩa vụ quân sự",
          "D. Luật Công An",
        ],
        correctIndex: 0,
        id: "133",
      },
      {
        question:
          "Vùng thềm lục địa thuộc biển Việt Nam có chế độ pháp lý như:",
        image: "null",
        options: [
          "A. Vùng đặc quyền kinh tế",
          "B. Vùng lãnh hải",
          "C. Vùng đất trên đảo và quần đảo",
          "D. Trên đất liền",
        ],
        correctIndex: 0,
        id: "134",
      },
      {
        question:
          "Biên giới quốc gia trên biển của Việt Nam được hoạch định và:",
        image: "null",
        options: [
          "A. Đánh dấu bằng các tọa độ trên hải đồ",
          "B. Ghi chú bằng các tọa độ trên hải đồ",
          "C. Đánh dấu bằng các tọa độ trên bản đồ",
          "D. Chú thích bằng các tọa độ trên bản đồ",
        ],
        correctIndex: 0,
        id: "135",
      },
      {
        question:
          "Một trong những quan điểm của Đảng về xây dựng và bảo vệ chủ quyền lãnh thổ, biên giới quốc gia là:",
        image: "null",
        options: [
          "A. Chủ quyền lãnh thổ, biên giới quốc gia là thiêng liêng bất khả xâm phạm của",
          "B. Chủ quyền lãnh thổ, biên giới quốc gia là một bộ phận rất quan trọng của cách",
          "C. Chủ quyền lãnh thổ, biên giới quốc gia là yếu tố cơ bản nhất cho sự nghiệp xây",
          "D. Chủ quyền lãnh thổ, biên giới quốc gia là nội dung chủ yếu trong sự nghiệp xây",
        ],
        correctIndex: 0,
        id: "136",
      },
      {
        question: "Lãnh thổ quốc gia là:",
        image: "null",
        options: [
          "A. Phạm vi không gian được giới hạn bởi biên giới quốc gia",
          "B. Phạm vi không gian của vùng đất, vùng trời và vùng biển quốc gia",
          "C. Phạm vi giới hạn thuộc chủ quyền hoàn toàn và đầy đủ của quốc gia",
          "D. Phạm vi giới hạn một phần của trái đất thuộc chủ quyền quốc gia",
        ],
        correctIndex: 0,
        id: "137",
      },
      {
        question: "Bảo vệ chủ quyền biển đảo quốc gia là:",
        image: "null",
        options: [
          "A. Sử dụng tổng hợp các lực lượng và biện pháp chống lại sự xâm phạm, phá hoại",
          "B. Sử dụng các lực lượng và các biện pháp làm thất bạimọi âm mưu, thủ đoạn thôn",
          "C. Sử dụng tổng hợp các lực lượng vũ trang đánh bại mọi hành động phá hoại, xâm",
          "D. Sử dụng mọi lực lượng, phương tiện, đấu tranh toàn diện chống lại mọi kẻ thù",
        ],
        correctIndex: 0,
        id: "138",
      },
      {
        question:
          "Đặc trưng chính trị và tính pháp lý thiết yếu của một quốc gia độc lập, được thể hiện trong:",
        image: "null",
        options: [
          "A. Hoạt động của các cơ quan nhà nước và trong hệ thống pháp luật quốc gia",
          "B. Quản lý chủ quyền lãnh thổ biên giới và duy trì trật tự an toàn xã hội",
          "C. Hoạt động kiểm soát của các cơ quan nhà nước theo quy định quốc tế",
          "D. Duy trì mọi hoạt động theo khuôn khổ luật pháp nhà nước và quốc tế",
        ],
        correctIndex: 0,
        id: "139",
      },
      {
        question: "Quan điểm xây dựng biên giới hòa bình hữu nghị, ổn định là:",
        image: "null",
        options: [
          "A. Vấn đề đặc biệt quan trọng của sự nghiệp xây dựng và bảo vệ Tổ quốc",
          "B. Yêu cầu chiến lược lâu dài của cách mạng Việt Nam",
          "C. Vấn đề sống còn của sự nghiệp công nghiệp hóa, hiện đại hóa đất nước",
          "D. Nội dung cốt lõi trong đường lối cách mạng Việt Nam",
        ],
        correctIndex: 0,
        id: "140",
      },
      {
        question:
          "Biên giới quốc gia trên biển của Việt Nam là ranh giới phía ngoài của:",
        image: "null",
        options: [
          "A. Lãnh hải Việt Nam",
          "B. Vùng tiếp giáp lãnh hải",
          "C. Vùng đặc quyền kinh tế",
          "D. Vùng thềm lục địa Việt Nam",
        ],
        correctIndex: 0,
        id: "141",
      },
      {
        question: "Vùng nước nội thủy của Việt Nam có chế độ pháp lý như:",
        image: "null",
        options: [
          "A. Lãnh thổ trên đất liền",
          "B. Các vùng biển khác",
          "C. Lãnh hải trên biển",
          "D. Vùng thềm lục địa",
        ],
        correctIndex: 0,
        id: "142",
      },
      {
        question: "Vùng biển thuộc chủ quyền của Việt Nam là:",
        image: "null",
        options: [
          "A. Vùng nội thủy và vùng lãnh hải",
          "B. Vùng lãnh hải và vùng tiếp giáp lãnh hải",
          "C. Vùng nội thủy và vùng đặc quyền kinh tế",
          "D. Vùng lãnh hải và vùng thềm lục địa",
        ],
        correctIndex: 0,
        id: "143",
      },
      {
        question: "Điểm cuối cùng của đường cơ sở vùng biển Việt Nam là:",
        image: "null",
        options: [
          "A. Đảo Cồn Cỏ",
          "B. Đảo Lý Sơn",
          "C. Đảo Hòn Mê",
          "D. Đảo Bạch Long Vĩ",
        ],
        correctIndex: 0,
        id: "144",
      },
      {
        question:
          "Lực lượng nòng cốt trong bảo vệ chủ quyền lãnh thổ, biên giới quốc gia là:",
        image: "null",
        options: [
          "A. Lực lượng vũ trang",
          "B. Lực lượng quân đội",
          "C. Lực lượng an ninh",
          "D. Lực lượng dân quân",
        ],
        correctIndex: 0,
        id: "145",
      },
      {
        question: "Vùng biển thuộc quyền chủ quyền Việt Nam là:",
        image: "null",
        options: [
          "A. Vùng đặc quyền kinh tế, vùng thềm lục địa",
          "B. Vùng nội thủy đến vùng tiếp giáp lãnh hải",
          "C. Vùng thềm lục địa, vùng tiếp giáp lãnh hải",
          "D. Vùng nước ngoài lãnh thổ trên biển",
        ],
        correctIndex: 0,
        id: "146",
      },
      {
        question: "Đảo Phú Quý thuộc địa phận tỉnh:",
        image: "null",
        options: [
          "A. Bình Thuận",
          "B. Ninh Thuận",
          "C. Bà Rịa - Vũng Tàu",
          "D. Kiên Giang",
        ],
        correctIndex: 0,
        id: "147",
      },
      {
        question: "Đảo Thổ Chu thuộc địa phận tỉnh:",
        image: "null",
        options: ["A. Kiên Giang", "B. An Giang", "C. Hậu Giang", "D. Cà Mau"],
        correctIndex: 0,
        id: "148",
      },
      {
        question:
          "Biên giới quốc gia của Việt Nam trong lòng đất được xác định bằng:",
        image: "null",
        options: [
          "A. Mặt phẳng thẳng đứng theo lãnh thổ quốc gia Việt Nam cắm sâu vào lòng đất",
          "B. Đường thẳng đứng theo biên giới Việt Nam trên đất liền cắm sâu vào lòng đất",
          "C. Hệ thống tọa độ trên bản đồ lãnh thổ quốc gia Việt Nam",
          "D. Hệ thống mặt phẳng thẳng đứng theo lãnh thổ Việt Nam",
        ],
        correctIndex: 0,
        id: "149",
      },
      {
        question:
          "Một trong những nội dung xây dựng và bảo vệ chủ quyền biển, đảo quốc gia là:",
        image: "null",
        options: [
          "A. Hoàn thiện thiết chế quản lý, bảo vệ lợi ích quốc gia trên biển, đảo",
          "B. Xây dựng nền quốc phòng toàn dân, an ninh nhân dân bảo vệ biển, đảo",
          "C. Hoàn thiện cơ chế quản lý, kết hợp với quốc phòng - an ninh",
          "D. Kết hợp phát triển kinh tế với đấu tranh bảo vệ lợi ích trên biển, đảo",
        ],
        correctIndex: 0,
        id: "150",
      },
      {
        question:
          "Tại các địa bàn trọng điểm về quốc phòng, an ninh, thành phần dân quân tự vệ còn có lực lượng:",
        image: "null",
        options: [
          "A. Dân quân tự vệ thường trực",
          "B. Dân quân tự vệ thường xuyên",
          "C. Dân quân tự vệ trực ban.",
          "D. Dân quân tự vệ trực chiến",
        ],
        correctIndex: 0,
        id: "151",
      },
      {
        question:
          "Một trong những biện pháp xây dựng lực lượng dân quân tự vệ hiện nay là:",
        image: "null",
        options: [
          "A. Xây dựng lực lượng dân quân tự vệ gắn với xây dựng cơ sở vững mạnh toàn",
          "B. Phát huy sức mạnh của toàn dân trên tất cả các lĩnh vực hoạt động xã hội",
          "C. Xây dựng lực lượng dân quân tự vệ vững mạnh, sẵn sàng chiến đấu cao",
          "D. Xây dựng lực lượng dân quân tự vệ rộng khắp ở các ngành và địa phương",
        ],
        correctIndex: 0,
        id: "152",
      },
      {
        question:
          "Thời hạn phục vụ của lực lượng dân quân tự vệ nòng cốt theo Luật Dân quân tự vệ năm 2009 là:",
        image: "null",
        options: ["A. 4 năm", "B. 3 năm", "C. 2 năm", "D. 5 năm"],
        correctIndex: 0,
        id: "153",
      },
      {
        question: "Tổ chức đơn vị dân quân tự vệ cao nhất là:",
        image: "null",
        options: [
          "A. Tiểu đoàn, hải đoàn",
          "B. Lữ đoàn, hải đoàn",
          "C. Đại đội, hải đội",
          "D. Trung đội, hải đội",
        ],
        correctIndex: 0,
        id: "154",
      },
      {
        question:
          "Để xây dựng lực lượng dân quân tự vệ có hiệu quả, chúng ta phải:",
        image: "null",
        options: [
          "A. Thường xuyên giáo dục, quán triệt sâu rộng các quan điểm, chủ trương, chính",
          "B. Phát huy sức mạnh của các cấp, các ngành, các địa phương và các tầng lớp nhân",
          "C. Phát huy sức mạnh của các cấp ủy Đảng, chính quyền và các tầng lớp nhân dân",
          "D. Thường xuyên củng cố sức mạnh tổng hợp của cả hệ thống chính trị và của các",
        ],
        correctIndex: 0,
        id: "155",
      },
      {
        question:
          "Dân quân tự vệ “là lực lượng nòng cốt trong xây dựng nền quốc phòng toàn dân trong thời bình”, là một trong những nội dung cùa:",
        image: "null",
        options: [
          "A. Vị trí vai trò của dân quân tự vệ",
          "B. Nội dung, nhiệm vụ của dân quân tự vệ",
          "C. Chức năng cơ bản của dân quân tự vệ",
          "D. Nhiệm vụ, chức trách của dân quân tự vệ",
        ],
        correctIndex: 0,
        id: "156",
      },
      {
        question:
          "Nhiệm vụ của dân quân tự vệ được quy định trong Luật Dân quân tự vệ 2009, là những nhiệm vụ:",
        image: "null",
        options: [
          "A. Cơ bản, thường xuyên trong mọi giai đoạn cách mạng đối với mọi tổ chức dân",
          "B. Chủ yếu, thường xuyên của sự nghiệp cách mạng Việt Nam trong thời chiến",
          "C. Quan trọng nhất của dân quân tự vệ trong sự nghiệp xây dựng và bảo vệ Tổ",
          "D. Cơ bản, thường xuyên xây dựng nền quốc phòng toàn dân, an ninh nhân dân",
        ],
        correctIndex: 0,
        id: "157",
      },
      {
        question: "Nhiệm vụ của lực lượng dân quân tự vệ cơ động là:",
        image: "null",
        options: [
          "A. Chiến đấu, tiêu hao, tiêu diệt địch, chi viện cho lực lượng chiến đấu tại chỗ",
          "B. Chiến đấu, tiêu diệt địch, đánh bại địch tiến công trên địa bàn địa phương",
          "C. Chiến đấu, sẵn sàng chiến đấu trên địa bàn địa phương theo phương án",
          "D. Chiến đấu, cơ động chiến đấu trên địa bàn địa phương theo kế hoạch",
        ],
        correctIndex: 0,
        id: "158",
      },
      {
        question:
          "Nguyên tắc lãnh đạo của Đảng đối với lực lượng dự bị động viên nhằm mục đích:",
        image: "null",
        options: [
          "A. Bảo đảm sức mạnh của quân đội, đáp ứng yêu cầu bảo vệ vững chắc Tổ quốc",
          "B. Duy trì sức mạnh chiến đấu của lực lượng dự bị động viên đáp ứng yêu cầu",
          "C. Hoàn thiện cơ chế lãnh đạo và tăng cường chất lượng cho lực lượng vũ trang",
          "D. Hoàn thiện và tăng cường số lượng, chất lượng cho lực lượng vũ trang khi có",
        ],
        correctIndex: 0,
        id: "159",
      },
      {
        question:
          "Quyền hạn bổ nhiệm các chức vụ trong ban chỉ huy quân sự xã là:",
        image: "null",
        options: [
          "A. Chủ tịch ủy ban nhân dân huyện",
          "B. Chỉ huy trưởng ban chỉ huy quân sự huyện",
          "C. Chính trị viên ban chỉ huy quân sự huyện",
          "D. Bí thư đảng ủy huyện",
        ],
        correctIndex: 0,
        id: "160",
      },
      {
        question:
          "Thực hiện nhiệm vụ xây dựng lực lượng dân quân tự vệ hiện nay, chúng ta phải:",
        image: "null",
        options: [
          "A. Coi trọng chất lượng là chính",
          "B. Chú trọng chất lượng chính trị",
          "C. Tăng cường sức mạnh chiến đấu",
          "D. Xây dựng vững mạnh toàn diện",
        ],
        correctIndex: 0,
        id: "161",
      },
      {
        question: "Quân nhân dự bị động viên được đăng ký, quản lý tại:",
        image: "null",
        options: [
          "A. Nơi cư trú",
          "B. Nơi công tác",
          "C. Đơn vị dự bị động viên",
          "D. Nơi tập trung động viên",
        ],
        correctIndex: 0,
        id: "162",
      },
      {
        question: "Đối tượng tạo nguồn sỹ quan dự bị:",
        image: "null",
        options: [
          "A. Sỹ quan xuất ngũ",
          "B. Binh sỹ xuất ngũ",
          "C. Thanh niên chuẩn bị nhập ngũ",
          "D. Dân quân tự vệ thường trực",
        ],
        correctIndex: 0,
        id: "163",
      },
      {
        question:
          "Khi tổ chức lực lượng dự bị động viên, sắp xếp quân nhân dự bị hạng một trước, nếu thiếu thì sắp xếp:",
        image: "null",
        options: [
          "A. Quân nhân dự bị hạng hai",
          "B. Dân quân tự vệ hạng một",
          "C. Quân nhân dự bị hạng ba",
          "D. Dân quân tự vệ cơ động",
        ],
        correctIndex: 0,
        id: "164",
      },
      {
        question:
          "Thực hiện nghiêm túc, đầy đủ các chế độ, chính sách của Đảng và Nhà nước đối với lực lượng dự bị động viên là:",
        image: "null",
        options: [
          "A. Trách nhiệm của toàn xã hội",
          "B. Thực hiện lợi ích xã hội",
          "C. Thực hiện chính sách xã hội",
          "D. Trách nhiệm của các địa phương",
        ],
        correctIndex: 0,
        id: "165",
      },
      {
        question: "Dân quân được tổ chức ở:",
        image: "null",
        options: [
          "A. Xã, phường, thị trấn",
          "B. Cơ quan, tổ chức nhà nước",
          "C. Xã, phường, cơ quan nhà nước",
          "D. Xã, Phường, đơn vị sự nghiệp",
        ],
        correctIndex: 0,
        id: "166",
      },
      {
        question:
          "Khó khăn cho thực hiện động viên công nghiệp quốc phòng trong kinh tế thị trường phát triển và xu thế hội nhập kinh tế quốc tế:",
        image: "null",
        options: [
          "A. Bảo đảm bí mật quân sự",
          "B. Bảo đảm an sinh xã hội",
          "C. Bảo đảm an ninh trật tự",
          "D. Bảo đảm nguồn nhân lực",
        ],
        correctIndex: 0,
        id: "167",
      },
      {
        question:
          "Độ tuổi của công dân Việt Nam tham gia lực lượng dân quân tự vệ là:",
        image: "null",
        options: [
          "A. Nam từ đủ 18 tuổi đến hết 45 tuổi, nữ từ đủ 18 tuổi đến hết 40 tuổi",
          "B. Nam từ đủ 20 tuổi đến hết 45 tuổi, nữ từ đủ 18 tuổi đến hết 40 tuổi",
          "C. Nam từ đủ 18 tuổi đến hết 50 tuổi, nữ từ đủ 20 tuổi đến hết 45 tuổi",
          "D. Nam từ đủ 20 tuổi đến hết 45 tuổi, nữ từ đủ 20 tuổi đến hết 40 tuổi",
        ],
        correctIndex: 0,
        id: "168",
      },
      {
        question:
          "Một trong những quan điểm, nguyên tắc xây dựng lực lượng dự bị động viên là:",
        image: "null",
        options: [
          "A. Phát huy sức mạnh của các bộ, ngành và địa phương",
          "B. Phát huy sức mạnh của toàn dân trên tất cả các lĩnh vực hoạt động xã hội",
          "C. Xây dựng lực lượng dự bị động viên hùng mạnh, sẵn sàng chiến đấu cao",
          "D. Phát huy sức mạnh tổng hợp của cả hệ thống chính trị ở địa phương",
        ],
        correctIndex: 0,
        id: "169",
      },
      {
        question: "Dân quân tự vệ Việt Nam thành lập ngày, tháng, năm nào?",
        image: "null",
        options: [
          "A. 28/03/1935",
          "B. 19/08/1945",
          "C. 22/12/1944",
          "D. 23/09/1945",
        ],
        correctIndex: 0,
        id: "170",
      },
      {
        question:
          "“Hình thức thích hợp để tập hợp, thu hút đông đảo quần chúng lao động và giải quyết những nhiệm vụ đặt ra trong công tác bảo vệ an ninh trật tự” là một trong những vị trí, tác dụng của:",
        image: "null",
        options: [
          "A. Phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "B. Phong trào phòng chống tội phạm và tệ nạn xã hội",
          "C. Phong trào vì an ninh, trật tự Tổ quốc",
          "D. Phong trào giữ gìn trật tự, an toàn xã hội",
        ],
        correctIndex: 0,
        id: "171",
      },
      {
        question:
          "Một trong những vị trí, tác dụng của phong trào toàn dân bảo vệ an ninh Tổ quốc là:",
        image: "null",
        options: [
          "A. Một bộ phận gắn bó chặt chẽ với phong trào cách mạng khác trong cả nước",
          "B. Một bộ phận liên quan chặt chẽ, gắn bó với nhiệm vụ bảo vệ an ninh quốc gia",
          "C. Một nội dung quan trọng trong bảo vệ an ninh quốc gia và trật tự, an toàn xã hội",
          "D. Một thành phần không thể thiếu trong phong trào cách mạng XHCN",
        ],
        correctIndex: 0,
        id: "172",
      },
      {
        question: "Mục đích của phong trào toàn dân bảo vệ an ninh Tổ quốc là:",
        image: "null",
        options: [
          "A. Huy động sức mạnh của nhân dân để phòng ngừa, phát hiện, ngăn chặn, đấu",
          "B. Giúp cho lực lượng công an có điều kiện triển khai sâu rộng công tác nghiệp vụ",
          "C. Trực tiếp phòng ngừa, đấu tranh chống tội phạm, ngăn chặn các tệ nạn xã hội",
          "D. Huy động sức mạnh của các tổ chức chính trị - xã hội để phòng chống tội phạm",
        ],
        correctIndex: 0,
        id: "173",
      },
      {
        question:
          "Xây dựng điển hình và nhân điển hình tiên tiến là nội dung của:",
        image: "null",
        options: [
          "A. Phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "B. Nhiệm vụ của quần chung nhân dân trong bảo vệ an ninh Tổ quốc",
          "C. Đặc điểm xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "D. Mục đích của phong trào đoàn kết nhân dân bảo vệ an ninh Tổ quốc",
        ],
        correctIndex: 0,
        id: "174",
      },
      {
        question:
          "“Tham gia xây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạnh” là một trong những nội dung cơ bản của:",
        image: "null",
        options: [
          "A. Công tác phòng chống  tội phạm và tệ nạn xã hội",
          "B. Công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "C. Công tác bảo vệ an ninh Tổ quốc ở cơ sở",
          "D. Công tác giữ gìn trật tự, an toàn xã hội",
        ],
        correctIndex: 1,
        id: "175",
      },
      {
        question:
          "Quần chúng nhân dân đông đảo là nền tảng, là chỗ dựa vững chắc để tổ chức xây dựng nền an ninh nhân dân là nội dung của:",
        image: "null",
        options: [
          "A. Đặc điểm của quần chúng nhân dân trong bảo vệ tổ quốc",
          "B. Ý nghĩa của quần chúng nhân dân trong bảo vệ tổ quốc",
          "C. Vai trò của quần chúng nhân dân trong bảo vệ tổ quốc",
          "D. Hiệu quả của quần chúng nhân dân trong bảo vệ tổ quốc",
        ],
        correctIndex: 2,
        id: "176",
      },
      {
        question:
          "“Vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội phạm” là một trong những nội dung cơ bản của: Downloaded by D?ng Hu?nh Ti?n (huynhtiendung21606@gmail.com) lOMoARcPSD|49832103",
        image: "null",
        options: [
          "A. Công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "B. Công tác vận động quần chúng nâng cao tinh thần cảnh giác cách mạng",
          "C. Công tác tuyên truyền của lực lượng công an nhân dân",
          "D. Công tác vận động quần chúng của các cấp, các ngành",
        ],
        correctIndex: 0,
        id: "177",
      },
      {
        question:
          "Một trong những nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc là:",
        image: "null",
        options: [
          "A. Xây dựng và mở rộng liên kết phối hợp chặt chẽ với các ngành, các đoàn thể",
          "B. Mở rộng liên kết phối hợp chặt chẽ với các tổ chức, cơ quan, đơn vị trong",
          "C. Phối hợp chặt chẽ với các phong trào thi đua khen thưởng của các ngành, các",
          "D. Xây dựng và duy trì liên kết chặt chẽ với các ngành, các tổ chức quần chúng",
        ],
        correctIndex: 0,
        id: "178",
      },
      {
        question:
          "“Tham gia xây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở vững mạnh” là một trong những nội dung cơ bản của:",
        image: "null",
        options: [
          "A. Công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "B. Công tác phòng chống tội phạm và tệ nạn xã hội",
          "C. Công tác bảo vệ an ninh Tổ quốc ở cơ sở",
          "D. Công tác giữ gìn trật tự, an toàn xã hội",
        ],
        correctIndex: 0,
        id: "179",
      },
      {
        question:
          "Một trong những vị trí, tác dụng của phong trào toàn dân bảo vệ an ninh Tổ quốc là:",
        image: "null",
        options: [
          "A. Là hình thức cơ bản để tập hợp thu hút đông đảo quần chúng phát huy quyền",
          "B. Một bộ phận liên quan chặt chẽ, gắn bó với nhiệm vụ bảo vệ ANQG và trật tự",
          "C. Một thành phần không thể thiếu trong phong trào cách mạng XHCN để bảo vệ",
          "D. Một hình thức quan trọng trong bảo vệ an ninh quốc gia và trật tự, an toàn xã",
        ],
        correctIndex: 0,
        id: "180",
      },
      {
        question:
          "Một trong những nội dung cơ bản của công tác xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc là: Downloaded by D?ng Hu?nh Ti?n (huynhtiendung21606@gmail.com) lOMoARcPSD|49832103",
        image: "null",
        options: [
          "A. Vận động toàn dân tích cực tham gia chương trình quốc gia phòng chống tội",
          "B. Nắm tình hình, xây dựng kế hoạch phát động phong trào toàn dân bảo vệ ANTQ",
          "C. Vận động nhân dân xây dựng khu dân cư văn hóa, giữ gìn trật tự an toàn xã hội",
          "D. Nắm tình hình và vận động toàn dân tích cực tham gia phong trào bảo vệ an",
        ],
        correctIndex: 0,
        id: "181",
      },
      {
        question:
          "Quần chúng nhân dân đông đảo là nền tảng, là chỗ dựa vững chắc để tổ chức xây dựng nền an ninh nhân dân là nội dung của:",
        image: "null",
        options: [
          "A. Vai trò của quần chúng nhân dân trong bảo vệ tổ quốc",
          "B. Ý nghĩa của quần chúng nhân dân trong bảo vệ tổ quốc",
          "C. Đặc điểm của quần chúng nhân dân trong bảo vệ tổ quốc",
          "D. Hiệu quả của quần chúng nhân dân trong bảo vệ tổ quốc",
        ],
        correctIndex: 0,
        id: "182",
      },
      {
        question:
          "Trong phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc, trước tiên phải:",
        image: "null",
        options: [
          "A. Điều tra nghiên cứu tình hình",
          "B. Xây dựng chương trình hoạt động",
          "C. Tuyên truyền cho mọi người",
          "D. Xác định cách thức thực hiện",
        ],
        correctIndex: 0,
        id: "183",
      },
      {
        question: "“Ngày Hội toàn dân bảo vệ an ninh Tổ quốc”?",
        image: "null",
        options: [
          "A. Ngày 19/8",
          "B. Ngày 08/9",
          "C. Ngày 19/5",
          "D. Ngày 23/9",
        ],
        correctIndex: 0,
        id: "184",
      },
      {
        question:
          "“Tuyên truyền, giáo dục và hướng dẫn quần chúng nhân dân thực hiện nhiệm vụ bảo vệ an ninh trật tự” là một trong những nội dung của:",
        image: "null",
        options: [
          "A. Phương pháp xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "B. Nội dung của phong trào toàn dân bảo vệ an ninh Tổ quốc",
          "C. Nhiệm vụ của phong Trào toàn dân bảo vệ an ninh Tổ quốc",
          "D. Biện pháp của phong trào toàn dân bảo vệ an ninh Tổ quốc",
        ],
        correctIndex: 0,
        id: "185",
      },
      {
        question:
          "Đội Cờ đỏ là tổ chức quần chúng nòng cốt làm nhiệm vụ an ninh trật tự trong nhà trường là một tổ chức quần chúng có chức năng:",
        image: "null",
        options: ["A. Thực hành", "B. Tư vấn", "C. Quản lý", "D. Điều hành"],
        correctIndex: 0,
        id: "186",
      },
      {
        question:
          "Một trong những nội dung cơ bản của công tác xây dựng phòng trào toàn dân bảo vệ an ninh Tổ quốc là:",
        image: "null",
        options: [
          "A. Tham gia xây dựng tổ chức Đảng, chính quyền, đoàn thể quần chúng tại cơ sở",
          "B. Tuyên truyền giáo dục và hướng dẫn quần chúng nhân dân thực hiện nhiệm vụ",
          "C. Xây dựng kế hoạch cụ thể, triển khai tuyên truyền, giáo dục cho toàn dân tự",
          "D. Tuyên truyền giáo dục và hướng dẫn nhân dân xây dựng đời sống văn hóa tại",
        ],
        correctIndex: 0,
        id: "187",
      },
      {
        question:
          "Trong xây dựng các tổ chức, lực lượng quần chúng nòng cốt làm hạt nhân để xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc, Hội đồng an ninh trật tự cơ sở là tổ chức:",
        image: "null",
        options: [
          "A. Có chức năng tư vấn",
          "B.  Có nhiệm vụ giám sát",
          "C.  Có chức năng kiểm tra",
          "D.  Có trách nhiệm theo dõi",
        ],
        correctIndex: 0,
        id: "188",
      },
      {
        question:
          "Để huy động được sức mạnh của toàn dân tham gia nhiệm vụ bảo vệ an ninh trật tự trong quá trình xây dựng phong trào, cần phải có sự phối, kết hợp chặt chẽ giữa:",
        image: "null",
        options: [
          "A. Các lực lượng, các cơ quan Nhà nước, các tổ chức xã hội ở địa phương",
          "B. Các bộ, các ngành,  các tổ chức quần chúng và công an xã, phường",
          "C. Công an với quân đội, các tổ chức quần chúng nhân dân trên địa bàn",
          "D. Các tầng lớp nhân dân, các lực lượng vũ trang và bán vũ trang",
        ],
        correctIndex: 0,
        id: "189",
      },
      {
        question:
          "Xây dựng phong trào toàn dân bảo vệ an ninh Tổ quốc gắn liền với các cuộc vận động khác của Đảng và Nhà nước, gắn liền với việc:",
        image: "null",
        options: [
          "A. Thực hiện các chính sách ở địa phương",
          "B. Thực hiện công bằng ở địa phương",
          "C. Xây dựng môi trường xanh, sạch, đẹp",
          "D. Xây dựng nếp sống văn hóa lành",
        ],
        correctIndex: 0,
        id: "190",
      },
      {
        question: "Bảo vệ an ninh quốc gia là:",
        image: "null",
        options: [
          "A. Phòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm hại",
          "B. Bảo vệ các hoạt động phòng ngừa, phát hiện, ngăn chặn và đấu tranh với mọi",
          "C. Phòng ngừa, phát hiện, ngăn chặn, đấu tranh làm thất bại các hoạt động xâm",
          "D. Bảo vệ các công trình, cơ sở chính trị, an ninh,quốc phòng, kinh tế khoa học",
        ],
        correctIndex: 0,
        id: "191",
      },
      {
        question:
          "Lĩnh vực được xác định là cốt lõi, xuyên suốt nhất trong bảo vệ an ninh quốc gia là:",
        image: "null",
        options: [
          "A. An ninh chính trị",
          "B. An ninh kinh tế",
          "C. An ninh xã hội",
          "D. An ninh quốc phòng",
        ],
        correctIndex: 0,
        id: "192",
      },
      {
        question:
          "Lực lượng chuyên trách bảo vệ an ninh trên biển của nước ta hiện nay là:",
        image: "null",
        options: [
          "A. Cảnh sát biển",
          "B. Bộ đội Biên phòng",
          "C. Công an nhân dân",
          "D. An ninh quân đội",
        ],
        correctIndex: 0,
        id: "193",
      },
      {
        question:
          "“Bảo vệ môi trường” là một trong những nội dung của công tác:",
        image: "null",
        options: [
          "A. Giữ gìn trật tự, an toàn xã hội",
          "B. Giữ gìn nguồn nước sinh hoạt",
          "C. Giữ gìn an toàn các khu công nghiệp",
          "D. Giữ gìn vệ sinh, an toàn lao động",
        ],
        correctIndex: 0,
        id: "194",
      },
      {
        question:
          "Trạng thái xã hội bình yên, trong đó mọi người được sống yên ổn trên cơ sở các quy phạm pháp luật, các quy tắc và chuẩn mực đạo đức, pháp lý xác định, là nội dung của:",
        image: "null",
        options: [
          "A. Trật tự an toàn xã hội",
          "B. Trật tự an ninh xã hội",
          "C. Trật tự an toàn quốc gia",
          "D. Trật tự an ninh quốc gia",
        ],
        correctIndex: 0,
        id: "195",
      },
      {
        question: "Một trong những nội dung giữ gìn trật tự an toàn xã hội là:",
        image: "null",
        options: [
          "A. Giữ gìn trật tự công cộng",
          "B. Bảo đảm trật tự công cộng",
          "C. Bảo đảm an toàn lao động",
          "D. Giữ gìn an toàn vệ sinh thực phẩm",
        ],
        correctIndex: 0,
        id: "196",
      },
      {
        question:
          "Quan điểm của Đảng, Nhà nước ta trong bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội là phải tăng cường:",
        image: "null",
        options: [
          "A. Hiệu lực quản lý của Nhà nước",
          "B. Hiệu quả quản lý của các tổ chức",
          "C. Kiểm tra, xử phạt của lực lượng công an D. Hiệu lực quản lý của toàn xã hội",
        ],
        correctIndex: 0,
        id: "197",
      },
      {
        question:
          "“Đảng lãnh đạo trực tiếp về mọi mặt là nhân tố quyết định thắng lợi của cuộc đấu tranh bảo vệ an ninh quốc gia và giữ gìn trật tự an toàn xã hội” là một trong những nội dung thể hiện: Downloaded by D?ng Hu?nh Ti?n (huynhtiendung21606@gmail.com) lOMoARcPSD|49832103",
        image: "null",
        options: [
          "A. Quan điểm bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội",
          "B. Nhiệm vụ bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội",
          "C. Tính chất bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội",
          "D. Biện pháp bảo vệ an ninh quốc gia, giữ gìn trật tự, an toàn xã hội",
        ],
        correctIndex: 0,
        id: "198",
      },
      {
        question:
          "Một trong những nội dung thuộc vai trò quản lý của Nhà nước trong sự nghiệp bảo vệ an ninh quốc gia, giữ gìn trật tự an toàn xã hội là thường xuyên:",
        image: "null",
        options: [
          "A. Quan tâm xây dựng các cơ quan chuyên trách",
          "B. Củng cố kiện toàn các tổ chức quần chúng",
          "C. Xây dựng củng cố các tổ chức an ninh trật tự cơ sở",
          "D. Làm tốt công tác tuyên truyền, giáo dục ở cơ sở",
        ],
        correctIndex: 0,
        id: "199",
      },
      {
        question:
          "Đối tượng xâm phạm trật tự an toàn xã hội khác biệt cơ bản với đối tượng xâm phạm an ninh quốc gia là:",
        image: "null",
        options: [
          "A. Không có mục đích chống lại Đảng, Nhà nước",
          "B. Chống phá Đảng, Nhà nước và chế độ xã hội",
          "C. Hoạt động thành băng nhóm có tổ chức",
          "D. Phạm tội về an ninh quốc gia, trật tự xã hội",
        ],
        correctIndex: 0,
        id: "200",
      },
    ],
  },
  "gdqp-drive": {
        "name": "Giáo dục Quốc phòng - DRIVE",
        "durationMinutes": 180,
        "data": [
            {
                "id": "1",
                "question": "Một trong những nộ! dung xây dựng Yâ bảo vệ chú quyên 1420 q C1 | gi",
                "image": "IMG_20260818_161218.jpg",
                "options": [
                    "B: Kết hợp chặt chế giữa đâu tranh quân bên phòng toàn dân, an ninh nhân dân sư với bảo đảm an ninh chính trị Ca i1 Ca lá Cấu !$",
                    "C: Xây dưng và phát trên nên kinh tê kết 3 lân ỢP VƠI quoc DhODE â1\\ HHHH¡ hành nhán tirnh Fan hanh pháp, tư pháp trên mọi mặt X ¡ : Câu 22 đa) L3 tz = Đáp Án"
                ],
                "correctIndex": 2
            },
            {
                "id": "2",
                "question": "Irong nghệ thuật kêt hợp dầu tranh giữa cac mặt tran thì mặt trận on quân sự được xác định: Cia” † —, uvết định sức mạnh chính ] Của 13 GV (Cial1 j (ấu lá | SGGHGhï Cial§ | È Ca lề |",
                "image": "IMG_20260818_161250.jpg",
                "options": [
                    "C: Là ^ ¿ . L2 ` l Sa mặt trận quyết định thăng lợi trực  DE0 3101 7P lí: Ca 30 ` Ác ị — : = >"
                ],
                "correctIndex": 2
            },
            {
                "id": "3",
                "question": "Một trong nhữn§ nguyên tắc cơ Dan X43 poớc : NCT au 9: U x ị : » ^ ——— Cáa 3 \\ X ' Từng quân đôi có | \\ luai CO tính B Xây dưng quan đối hiện đai em chiên đâu cao — |_ l Câu LỲ Câu lá ¬ án đổi chính",
                "image": "IMG_20260818_161301.jpg",
                "options": [
                    "C: Xây dựng quân đội chính quy số lượng và chât lượng \" ‹ Ù   ị",
                    "D: Xây dựng quân đội hùng mạnh cả về  2e"
                ],
                "correctIndex": 2
            },
            {
                "id": "4",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_161315.jpg",
                "options": [
                    "A: Đảng không nhườn g. ặc chia sẻ 2NNESETELES ^^ — — quyên lãnh đạo cho bất cứ giai câp, lực  ng cho b Ỗ [ 1 Dinh\" mm lượng, tô chức nào  ị mm ( Lâno 5»( nÌ TƠI ( Ẻ }⁄ h IUIV€n lãnh đao lực lượng =  Errm Á Ũ › Cần 1? ^` Thớc 0"
                ],
                "correctIndex": 0
            },
            {
                "id": "5",
                "question": "Khởi nghĩa Tây Sơn và các Cuộc kháng chiên chồng quan Xiem, qu: L_— xâm lược Mãn Thanh vào những năm: TỶ | cás | E—",
                "image": "IMG_20260818_161330.jpg",
                "options": [
                    "A: 1784 - 1785, 1788 - 1789 B- 1784 - 1786, 1788 - 1753   Ù j M.‹©:‹2: ^` “5h j \" €2 .VJ % d0 EN « : w, E"
                ],
                "correctIndex": 0
            },
            {
                "id": "6",
                "question": "“Phần yun chiên lược Yê qu0€ phòng an n1H”, ét hợp với YHHŠ Lộ trên cơ sở quy hoạch các Yùn§ dân cư theo nguyên täc báo vệ đi đôi với XâAY ị EE7R dựng đât nước” là một nội dung củ",
                "image": "IMG_20260818_161351.jpg",
                "options": [
                    "A: Xây dựng thế trận quốc phòng toả",
                    "B: Biên pÏ KT pha di to TH? toan"
                ],
                "correctIndex": 0
            },
            {
                "id": "7",
                "question": "Để đảm bão sự lãnh đạo của Đảng đôi với lực lượng Yữ trang nhân đ41; phải xây dựn§ các tô chức Đản8: | e| | RSR — EM RE RETR [ar| | CÓ SỨC PUẾI",
                "image": "IMG_20260818_161406.jpg",
                "options": [
                    "D: Trong sạch, vững mạnh về chính trị, tư —— k tưởng và tô chức : : - g XIN ch mm á t§ >8 sức 0"
                ],
                "correctIndex": 3
            },
            {
                "id": "8",
                "question": "Giáo dục chính f1 Le | K2R rc chính trị. lậ BS",
                "image": "IMG_20260818_161419.jpg",
                "options": [
                    "B: Nâng cao nhận thức chí h trị, !ẬP =n Nnn:. trường tư tưởng vững vâng. REETR EEm [ăn  Em Của “mm kỞ; RE Cầu 2 lj"
                ],
                "correctIndex": 1
            },
            {
                "id": "9",
                "question": "Trong chiến lược quân sự, ÐAnễ ta đã chỉ đạo phươn thức tiến hành chiến tranh là: Cảa 7 Cáa 8 (inl4 | ( — | ở, :",
                "image": "IMG_20260818_161440.jpg",
                "options": [
                    "C: Chiến tranh nhân dân kết hợp giữa địa mi can phương với các binh đoàn chủ lực  bộ đội chủ lực Cán I9 z của địa phương ( 3a ?9  ị Củn 2] mm = r"
                ],
                "correctIndex": 2
            },
            {
                "id": "10",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_161454.jpg",
                "options": [
                    "D: Nhà nước, Chính phủ.  : Kmg Ỷ bị >"
                ],
                "correctIndex": 3
            },
            {
                "id": "11",
                "question": "Theo quan điểm của chủ nghĩa Mác-LênIn YÊ bản chât của chien cái | tranh: [ cà | EmR | cu? _ La | vớ kử ( : - * ` đ b [SE | „ vở §R",
                "image": "IMG_20260818_161512.jpg",
                "options": [
                    "B: Là kế tục chính trị băng thủ đoạn bạo  cán  „he man  can  mm __ứm= L@!  ê đạt được mục tiêu ' ỹ Câu ?2 ` \\ đao)"
                ],
                "correctIndex": 1
            },
            {
                "id": "12",
                "question": "Nội dung GDQPAN học phần [ là những vẫn đề cỡ bản về: o3 | Câu ế Cia? | Câu 8 F F ¬sÑ",
                "image": "IMG_20260818_161605.jpg",
                "options": [
                    "A: Dường lối quốc phòng và an ninh của :Ð ải ] Cáa 10 * ˆ^ « ^ : HỊ! me. Đảng Cộng sản Việt Nam Cáal?  tuaM  - (ául4  P q26 vñ‹ € Đáp An () hông 7 E"
                ],
                "correctIndex": 0
            },
            {
                "id": "13",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_161634.jpg",
                "options": [
                    "B: Bảo vệ vai trò lãnh đ 1a Đá ộ nh  : ệ vaI tro ao cúa Đáng Cộng Cám  sản Noi Nam Cial?  [ cánh  Cấu lá Của lŠS  Của l3  1111 LF EƯƠnØ (Cia3l  ê * Hị HN"
                ],
                "correctIndex": 1
            },
            {
                "id": "14",
                "question": "Tô chức biên chế lực lượng vũ trang nhân dân cần phi!: Câu Š Cinố - Của 7 Cáo 8 Cáa ? r:1311F1 Câu 19 kì Cảø !Ì Cứ» Ì2 Cá l1 | Cáa lá Cáo Ì% - : +” . \\ M ,À *A —",
                "image": "IMG_20260818_161654.jpg",
                "options": [
                    "C: Xuất phát từ hoàn cảnh, điêu kiện cụ  thẻ của đât nước lì iš xa. “ Đáp An"
                ],
                "correctIndex": 2
            },
            {
                "id": "15",
                "question": "Chủ tịch Hò Chí Minh khăng định sự ra đời cúa quân đội t",
                "image": "IMG_20260818_161708.jpg",
                "options": [
                    "A: Là mội tắt yếu có tính quy luật trong  _-— “”j è. # £ ˆ ˆ ` L4 h (1H21 1Ø] ST dáu tránh ii: cấp, đầu tranh dân tộc Ở CielL  Việt Nam. (áulT  Của l1  Cáal4  Câu l1 Cáa ló q m mg ‹é Đáp Á © € pÁn"
                ],
                "correctIndex": 0
            },
            {
                "id": "16",
                "question": "Trong chiên tranh nhân dân bảo vệ f0 qu0G› thề trận cua chiên tranh LS¬ đượ",
                "image": "IMG_20260818_161725.jpg",
                "options": [
                    "A: Bề trí rộng trên cả nước, nhưng phải  rên cả nước, tập trung Ở có trọng tâ lỄ KóÍ tý = [cai  Em Cấu lá Cậu l5 IƯỚC, Lập trung ØƠ `& ¬ cảnh)"
                ],
                "correctIndex": 0
            },
            {
                "id": "17",
                "question": "Một trong nhữn§ nôi dung chủ yếu cúa chiên lược quân sự Việt Nam Le | là: KT Le | Lcàớ | ề 5 ⁄ , ` , L$ Le |",
                "image": "IMG_20260818_161746.jpg",
                "options": [
                    "B: Xác định đúng kẻ thù, đúng đôi tượng tác chiên TRE Cầu l2 [cá  Cầu lá Câa l$ Cân lố ị X Í  Ciul$   Ji HIẾP Câu l9  CŒñ  ị Cá ? N ỹ a®€ [sen]"
                ],
                "correctIndex": 1
            },
            {
                "id": "18",
                "question": "l: Trong xây dựng tiêm lực quốc Thông an nI\"”; : thân là: [cx_ Câu Š K1 KR em H 1 đ11E lau fao nen SúC manh Cwø11 | (iøl2 | | cá | Cầa lá CálS | | : : : | MÔ—ổ",
                "image": "IMG_20260818_161755.jpg",
                "options": [
                    "D: Nhân tổ cơ bản tạo nên sức mạnh của Cáøl7  x :  Đến) quốc phòng an ninh Ciul9  Ỉ “s2 4 b)"
                ],
                "correctIndex": 3
            },
            {
                "id": "19",
                "question": "Việc trang bị Yủ khí cho dân quần tự Y€ do: .. Cáo ? - | | “Của 4 CwlI | tậu 17 | Cáa 1Ã TY. và mmaN|",
                "image": "IMG_20260818_161805.jpg",
                "options": [
                    "C: Độ trướng Bộ Quốc phòng quy định D de 4 Cáa21  N đÐGœ) BS XEDSP luo/20a, NẾ"
                ],
                "correctIndex": 2
            },
            {
                "id": "20",
                "question": "Chiên dịch Điện Biên Phủ chúng t2 đã thay đổi ph _ 7TR chiến chiên dịch: g8 8 | c_ Cáu ll EETR [on j - Tyy “đá < LỆ,",
                "image": "IMG_20260818_161827.jpg",
                "options": [
                    "D: Từ “đánh nhanh, thắng nhanh” sang Cá l8 “đánh chắc. tiên chắc”  Á ỹ Cáu??  P` đa@b () m ê @@"
                ],
                "correctIndex": 3
            },
            {
                "id": "21",
                "question": "Một tr0nE những nội dun§ vạn dộn6 xây dựng ph0nš mm bảo về an ninh T0 quoc là: RE r ÊT VƯÊN:",
                "image": "IMG_20260818_161847.jpg",
                "options": [
                    "B: Vân động quân chúng tham gia Xây  cáð — : Vận độ àn viên, thanh mến tham tử) Mgj..... vàn T _ˆ- động do c  HSện dựng tô chức Đảng, chính quyên, đoàn thê KEO øia bảo vệ an ninh. trật tự Ở cơ SƠ § : Vệ REETR _ (ai cƠ SỞ VỮNE mạnh E—",
                    "C: Vận động nhân dân phát động phong",
                    "D: Vân động toàn dân tích cực tham ø1a a0 toàn dân b:  £ \"3 TC 3 Ầ : ` Ẩ Ki” (I n dân bảo vệ an ninh, trật tự ở cơ ƒ_ chương trình quốc gia phòng, chống lô) phạm và tệ nạn xã hội ` § : : Câu I  H) » EŸ ty ĐỊL XT"
                ],
                "correctIndex": 2
            },
            {
                "id": "22",
                "question": "Một trong những 191 dung kêt hợp kính tÊ với qu0€ P HÀ x s“° 2 ,` ^ bế, L2 vùng biên, đảo cần tập tFu\"§ là: E8 Si Ấ , 7 ˆ ⁄ Ẫ E— \\: Có cơ chế chính sách thoa dan °",
                "image": "IMG_20260818_161910.jpg",
                "options": [
                    "B: Có cơ chế chính sách thoa đáng đê NHI 0nvennÿ( lậ]  động viên, khích lệ dân ra đảo bám trụ — sô M  làm ăn lâu dài (Cấu lá CílS   tàu thuyên đánh bắt Cáa J9 ¡ hở [cai  ' Câu ?? Á mà t§ Thang 0"
                ],
                "correctIndex": 1
            },
            {
                "id": "23",
                "question": "Trong xây dưng tiêm lực q19£ phòng 2\" ninh, tiêm lực 119 (0 sức ^ Ấ % ` ˆ x ˆ A Ặ ẤN “ˆ L— mạnh vật chát cho nền quốc phòng {02n dân an nính nhân dân, là cơ sớ vật \\ ) vuyê ` IÃ vn Lan chất của các tiêm lực khác? [Le RR T | R5 .iẢ ILC qQuUaI ự an ninh Cáa II ”rTR Km) Ca l5 Cứ» l6 | Cám 17 | | T : Cá l# |",
                "image": "IMG_20260818_161917.jpg",
                "options": [
                    "D: Tiêm lực kinh tê Cáo l9   Cáu?7  ^` 0? t8 62 ` .‹- Đáp Án  () Bu4 :"
                ],
                "correctIndex": 3
            },
            {
                "id": "24",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_161927.jpg",
                "options": [
                    "A: Chiến tranh có từ khi xuất hiện chê độ 'khí , ý Ã * * , h  ¡nh FT tư hữu, có giai cấp và nhà nước   Cáu lÌ  cai   cxn j Câu l4 Câo I§  Câu Ì7   Cá l§  :   Cầu 2l § Câu 12 ` € lị » VN. 0 t§ ”:mnnpsmmp=   ; e6 C0"
                ],
                "correctIndex": 0
            },
            {
                "id": "25",
                "question": "Đối với một quốc Ø1; hoạt độn§ kinh tê là: | c",
                "image": "IMG_20260818_161941.jpg",
                "options": [
                    "A: lo;¿ dôn, quan trọng khốn 9°",
                    "B: Hoạt động cơ bản, thường xuyên, găãn “Ä & ` hs * L2 -ẨÂ KEETR  liền với sự tôn tại và phát triển  cụ   cán   cá j  `. Câu 22 ^` 8œ “ ^° € “ Đá» An ()"
                ],
                "correctIndex": 0
            },
            {
                "id": "26",
                "question": "Việt Nam có đường biên giới trén bộ dài b¿ cu | : Tiên, | cu Cian? | (áu® | ch",
                "image": "IMG_20260818_161959.jpg",
                "options": [
                    "B: 4554 km  can j Cíl?  Của l1 Cild  Cás I$ Ckelế  Cául7   : C#ø1#  Cầu 19 Á : xử ‹&amo ss.4s Án  () I§ S e s"
                ],
                "correctIndex": 1
            },
            {
                "id": "27",
                "question": "Tàu thuyên của các quoc 8!“ khác có được đi lại tron§ Ẻ HH : ` Mí ^ r D + Tứ | của Việt Nam không? 8T",
                "image": "IMG_20260818_162012.jpg",
                "options": [
                    "A: Được phép đi lại không gâY hại ;D l¡ lại tự d Câu lÏ Cầa l2 Câa I1 (Cáal4  CáalS  Câu I? l Cía?0  (Cáaø2l  kì - t§ M Eáp Án ` N‹Á: La v “3 lÐ)"
                ],
                "correctIndex": 0
            },
            {
                "id": "28",
                "question": "Môt trong những mục đích xây dựng nên qu9€ phòng toan dân, an L— ninh nhân dân vững mạnh là: | cmẽ | F‹ s 4A *A ˆ | cao |",
                "image": "IMG_20260818_162023.jpg",
                "options": [
                    "A: Tạo thế chủ động cho sự nghiệp Xây “nơ cơ sở vât chât nầng cao ` k4 ˆ Ẫ : dựng và bảo vệ Tô quôc re lương vũ tranø Cáu l?  can Câu lá CáuÌlS  rường hòa bình đề phát  cai9  ` 1L@(( l1 (7Á  TY ĐPERET 0"
                ],
                "correctIndex": 0
            },
            {
                "id": "29",
                "question": "Đảng ta đã chỉ đạo tiến hành chiên tranh với tính thân: Lon_ | caõ | 5N | cào | \\; Tự lực canh SIH! | ¡ dựa lo ban bẻ | can | Em [ca | | cụ | cu | |",
                "image": "IMG_20260818_162033.jpg",
                "options": [
                    "D: Tự lực cánh sinh, đánh lâu dài, dựa vào sức mình là chính K5 : TIÀ đ$cÐ I§ ” pAn 6@ ()"
                ],
                "correctIndex": 3
            },
            {
                "id": "30",
                "question": "Xây dựng tiềm lực khoa học c0 nghệ của nên quöc P 8 Lo | an ninh nhân dân là: KEmR | cu | cu | : : : — \\: Tạ",
                "image": "IMG_20260818_162055.jpg",
                "options": [
                    "A: # Ấ . , liên: nghệ của quôc g1a đê khai thác phục vụ C— quốc phòng an ninh Câu lá Cául$S  MA  ỞÔ ¡ng ứng dụng kêt quả Cial?T  l [I]Ø HIVIIÀC VAO quốc  Clal9  nø an ninh Cu 10  Câu 2l § Cáu??  `( Sim) , €   HÀ ng `\"",
                    "B: Tạo nên khả năng về khoa học công"
                ],
                "correctIndex": 1
            },
            {
                "id": "31",
                "question": "«Báo vệ an ninh quôc 819; báo đảm trật tự, an t04n Xã hôi là sự nghiệp L— cách mạng của nhân dân, do nhân dần, vì nhân dân” là nội dung củ",
                "image": "IMG_20260818_162107.jpg",
                "options": [
                    "B: Tính quân chúng Cá  (ái? Ì Cíal1  Cialá4 í Của 15 l Cialếé  Cáø ]7   Cá l9  ị Cá?  Cá?)  g t 3e ` . ` tq @ @ 1D Ấn [)"
                ],
                "correctIndex": 1
            },
            {
                "id": "32",
                "question": "Một trong ba bô phận của lực lượng vũ trang nhân dân Việt Nam là: | cá | | ca | mn Lm | = :",
                "image": "IMG_20260818_162129.jpg",
                "options": [
                    "B: Bảo vệ khu phô  cn  Câa ]?  GÌ Cá J8",
                    "D: Dân quân tự V ệ Câu ]?  cá   Cáo ?l è Ỷ Câu 22 ` ( â @ @ Đáp Án () +øØ /¿ `4 : í : E"
                ],
                "correctIndex": 1
            },
            {
                "id": "33",
                "question": "Lực lượng dự bị động viên bao gồm nhữn§ thành phần n49: | ca) SN E5N KmR TT nhìn",
                "image": "IMG_20260818_162140.jpg",
                "options": [
                    "B: Quân nhân dự bị và phương tiện kỹ Cầu lŠ KT Cás l8  LAÀH] à hải quân D Ca2  Á đ?øœb t8 mông ch \"-"
                ],
                "correctIndex": 1
            },
            {
                "id": "34",
                "question": "Dân quân tự Y€ biến có nhiệm Yu 1: Em KmTN KT EĐR š on | xi",
                "image": "IMG_20260818_162210.jpg",
                "options": [
                    "B: Làm nhiệm vụ trên hải đảo, vùng biên  cái:   cái  Cầu ÌS ọ II cs ị m p Án"
                ],
                "correctIndex": 1
            },
            {
                "id": "35",
                "question": "Quan điềm kết hợp dầu tranh quan sự với bao đảm an nính chính tr]; —— giữ gìn trật tự an toàn xã hội...có nghĩa là : Ciuế | Cân ? Câu 8 Cát | : ` ESS{",
                "image": "IMG_20260818_162225.jpg",
                "options": [
                    "A: Vì:à dánh giặc ngoài vừa dẹp thủ trong. Cầu ll Cái? ( Cial!  Ca l4  Câu l5 Ca lệ Câa 1? Cia Ì# IfNl Cia l9  (iø19  Câu 2l l ễ Cíu?!  Á đo ( ¬¬ t§ N— a"
                ],
                "correctIndex": 0
            },
            {
                "id": "36",
                "question": "Tiêm lực kính tế trong nọ dung xaY dựng tem lực quoc phònŠ£ toan — dân an ninh nhân dân: ( & ?€ (* 1 .Ä",
                "image": "IMG_20260818_162234.jpg",
                "options": [
                    "C: Là \" ứ Ũ ĐI .., điều kiện tạo sức mạnh vật chất cho _ quốc phỏng toàn dân an ninh nhân cu Š = `§ Ỹ s n e"
                ],
                "correctIndex": 2
            },
            {
                "id": "37",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_162244.jpg",
                "options": [
                    "D: Phòng, chống tội phạm xâm phạm trật Cáo 10 XS GA R Xàa Tiên nôn  `\\ : Khi N )Œœ : rĩ mm   r #e C € r7 ..  = l : TIỀN: Seo SN"
                ],
                "correctIndex": 3
            },
            {
                "id": "38",
                "question": "Tổ chức đơn VỊ dân quân tự Yé *° b ^Ƒ [cne_ | cu | K58 ` .° ` Lo | |",
                "image": "IMG_20260818_162253.jpg",
                "options": [
                    "B: Tiểu đoàn, hải đoàn KTR [cá   cai  [ca .  cá 8  [cá   can   cáa21  ỹ 4 Ti (6Ð sói Câu ?2 Á ()"
                ],
                "correctIndex": 1
            },
            {
                "id": "39",
                "question": "Theo quan điểm cúa chủ nghĩa Mác-Lênin thì bản chât chiên tranh: KR RE RKr5R : * Ấ . , P + ;< l1",
                "image": "IMG_20260818_162321.jpg",
                "options": [
                    "A: 1 thú don dê dạt d",
                    "B: Là kế tục của chính trị băng những LÍ H1 8c. biện pháp khác EETR cñ pHaP RETR can j Cấu l5 Câu }9  Câu ?l ạ Cáo 12 Á ‹œ@> lý ——r 0 TY Tam"
                ],
                "correctIndex": 1
            },
            {
                "id": "40",
                "question": "Mục đích của chiên tranh nhân đân báo vệ T? qu0€ là Ø1: | Gx‹_ E78 Cia? | ——",
                "image": "IMG_20260818_162329.jpg",
                "options": [
                    "A: Sử dụng tiềm lực quốc phòng, an ninh Cœl!  thù. (Cá Ì2? (Cal1  : Củ lý  ClaiS  (lá  : (Cái?  Cáa l§ : Cía J9 ' ad 11V QƯNØ Ca 10 (Cia1l  # vệ xế: tt"
                ],
                "correctIndex": 0
            },
            {
                "id": "41",
                "question": "Ycvan của Việt Nam là øì? C# Ì1 | : ` R ắ À ˆ Các",
                "image": "IMG_20260818_162341.jpg",
                "options": [
                    "D: Việt Nam khắng định chủ quyên không = thể tranh cãi đối với vùng biên, đảo của ID, Việt Nam trên Biển Đông, trong đó có hai áu 138 L + ` ` — quân đảo Hoàng Sa và Trường Sa. Cáu 29 _— PP. C2 Đáp Án _ () \"  =a e© \". ="
                ],
                "correctIndex": 3
            },
            {
                "id": "42",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_162355.jpg",
                "options": [
                    "A: Ủng hộ chiến tranh chính nghĩa, phản  lôc chiên tranh chong äp đói chiến tranh phi nghĩa. nô dịcÌ Câu l2  cán  Cẩa l4 Câu 5 tí c chiên tranh phản t§ \"“  Đáp Án  () ìs ”"
                ],
                "correctIndex": 0
            },
            {
                "id": "43",
                "question": "Ì: Quan điểm thực hiện toàn dân đánh giặc fr0nŠ chiến tranh nhần đan L— bảo vệ tổ quốc có ý nghĩ",
                "image": "IMG_20260818_162413.jpg",
                "options": [
                    "B: Là điêu kiện đê phát huy cao nhât sức KTE mạnh tông hợp trong cuộc chiên tranh. mm) man n1\" Níng 1, Cáu ]§ `. hiện đanh Ø1aC Câu Ì9 lÌ 141  h Cầu 22 `\\ căn . ¡mẰOỒ®Q@ Đáp Án  ()"
                ],
                "correctIndex": 1
            },
            {
                "id": "44",
                "question": "Những binh đoàn fr0n§ rừng, xây dựng; ' Hả : Ụ La, Quốc phòng có thê coi là: KĐT Câu 7 +Ã 'A Ẫ * P4 Ẩ [em | | |",
                "image": "IMG_20260818_162430.jpg",
                "options": [
                    "B: Biểu hiện cụ thê của sự kết hợp quốc E— phòng với kính tê [ cu  cán Cwl$  — II LAHE thu nhập cho quốc Cial9  _ m Ca ¡9 Cáa ?l Ế Cáu22  Á : 2® ị Sh ” ()"
                ],
                "correctIndex": 1
            },
            {
                "id": "45",
                "question": "«Trên các địa bàn. lĩnh Yực khác nhau, phohŠ trào toàn dân bảo Y€ an = ninh Tô quôc Có những biêu hiện khác nhau”, đó là: ca * Của l6 (C®& lÌ (Ca Ì* Của i6 Của I7",
                "image": "IMG_20260818_162453.jpg",
                "options": [
                    "D: Đặc điểm T ˆ ` ˆ ˆ - của phong (ráo toàn đân báo Cầu 19 ee= N ‡ . : HỊ _ANG ¬vỶ : TT œ"
                ],
                "correctIndex": 3
            },
            {
                "id": "46",
                "question": "Bước nào không thuộc nội dung thực hành động YI€8 công nghiệp Cuá4 | Ắ : s 2 T8 quốc phön§: Ch6 | Cáa ? | (Cát | Câu 9 j ”g Hộ P , °Ã 5 ,‹ .ñ —",
                "image": "IMG_20260818_162509.jpg",
                "options": [
                    "B: Phát triên kinh tê biên. Ciul1  Cà l3  (Ca l4 j Ử Ca l5 ' (Ca l6  C7  Chl,  Cáu I9  : Cáa210  Cñm?1  ‹ # Của ?? b` ⁄¬ _ © € Đáp Án  () k m"
                ],
                "correctIndex": 1
            },
            {
                "id": "47",
                "question": "Theo điểm chủ nể”: HN 78 phải: on | K2 Ko, RETR cu, [cen | [ c«1< | h “Ã Ẩ ` 4 __ Mot",
                "image": "IMG_20260818_162520.jpg",
                "options": [
                    "D: Tăng cường tiềm lực quốc phòng găn  [ơn  với phát triển kinh tê - xã hội. : TỶ Cáo 2? ` ‹=øœ) Đá Án ẤM f f§ j x € \"1 F ( má 25 CH"
                ],
                "correctIndex": 3
            },
            {
                "id": "48",
                "question": "“Chủ động phòng ngừa, phát hiện, ng\" chặn, đầu tranh chồng âm L2 mưu, hoạt động của các thế lực thù địch, phản động và tôi phạm... ˆ là mộf | cm | (rong những nội dung củ",
                "image": "IMG_20260818_162548.jpg",
                "options": [
                    "B: Vai trò phong trào toàn dân bảo vệ an : [on ninh Tô quốc Le  [cai  Câu l5 Cảa ló Ũ Ï 11 f nÌ cˆ ào toàn dân bảo về an : Cáu 22 Á ma l§ ` .‹- Đáp Án"
                ],
                "correctIndex": 1
            },
            {
                "id": "49",
                "question": "Một trong nhữn§ đói tượng được mI€\" học môn học GDQ KTR 5N Lee | | cai | Câu ]Š , \" , :rA ⁄ ` L4 'A",
                "image": "IMG_20260818_162649.jpg",
                "options": [
                    "D: Học sinh, sinh viên có băng tôt nghiệp — sỹ quan quân đội, công an Cáu!?  Cầa ?Il ặ Câu 17 Á ám G8 _ l§ ^ € mm )á£‹An () B Hs lở % ~"
                ],
                "correctIndex": 3
            },
            {
                "id": "50",
                "question": "Tiếm lực qu9€ phòng an ninh là: Ciau4 | Câu § C7 | h 3 4 Xinh Hân thư\"iật có ZMẾ",
                "image": "IMG_20260818_162719.jpg",
                "options": [
                    "A: Khả năng vẻ nhân lực, vật lực. tải l ` lấn , Ẫ ^ Ẫ *ˆA 'A L^. ên nhiêm HỐC =-Ñ chính có thê huy động đề thực hiện nhiệm ịu CâaH  vụ quốc phòng an ninh năÏ Cíal2  Cáo }1 * , ———— Cảul4  Ca ÌS ` L, Cáu l6  z 1I{Ì * Cá l8  _  Cául9  Cis20  Câu1l  Á H Cáa22  ^` ‹ lị › 0 _ xen ® @"
                ],
                "correctIndex": 0
            },
            {
                "id": "51",
                "question": "Trườn§ hợp nào s21 đây khó khăn fr0nE VIỆC (thực hiện kêt hợp kinh fẽ L— với quộc phöH§: F‹ « Ẩ L4 * ' L—~",
                "image": "IMG_20260818_162755.jpg",
                "options": [
                    "A: Kết hợp kinh tế với quốc phòng PO ð Zấ. h t€ với q0! phỏng (rong mx loanh nghiệp nước ngoài đâu tư tại Viết p Việt Nam cô YOH đầu tu KTR Nam rớc ngoài Le  Losi  Cấu l5 Cáa Ì9 x D tac Ad 4: Cán 12 ^` œ . 2 06 h"
                ],
                "correctIndex": 0
            },
            {
                "id": "52",
                "question": "Thực hiện nhiệm v9 báo về an ninh Tô qu9%; lực lượng côn 2\" có hạn, : lở và `, T. j.. ^ ˆ ` +5, _ñ L4 | không thê dựa 29 chuyên môn ma phải cần đền:",
                "image": "IMG_20260818_162830.jpg",
                "options": [
                    "B: Tai mắt cúa nhân dân  hs. p Vướng  ˆ@€ Đáp An () ft Xu ="
                ],
                "correctIndex": 1
            },
            {
                "id": "53",
                "question": "Biên giới qu0‹ gia của VIệt Nam được Xâ€ định bănŠ yêu f0 nào? ă ˆ L$ , £ F4 ð3Y DI 74  / đã",
                "image": "IMG_20260818_162910.jpg",
                "options": [
                    "A: Hệ thống các mốc quốc giới trên PC ờnø biên giới, các (o4 địa, các tọa độ trên hải đỏ. h uøœ) ¬ Š....tu bi sông.” ø"
                ],
                "correctIndex": 0
            },
            {
                "id": "54",
                "question": "PhonỆ trào f0 _ .-Z T",
                "image": "IMG_20260818_162947.jpg",
                "options": [
                    "D: Giữ vị trí chiến lược trong sự nghiệp 0  cách mạng  P ø"
                ],
                "correctIndex": 3
            },
            {
                "id": "55",
                "question": "Một ff0\"Š những bài học kính nghiệm về nghệ thuật quân sự Việt Nam được vận dụng vào Sử nghiệp báo vệ Tô quôc là quán (riệt tư tướn§: Ì",
                "image": "IMG_20260818_162955.jpg",
                "options": [
                    "A: Tích cực tiên công - Tích cực công KIC! $ Ạ la (mò"
                ],
                "correctIndex": 0
            },
            {
                "id": "56",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_163001.jpg",
                "options": [
                    "D: Chiến tranh có tỉ C) lể v'a ` - xe 2tr có từ khi xuất hiện chế độ „ có giai cập và nhà nước _3 =eồỒ Ø® € Đáp Án  () Bắn. E"
                ],
                "correctIndex": 3
            },
            {
                "id": "57",
                "question": "Việc bảo đảm hậu cần, kỸ thuật cho lực lượng dự ] dọ 2 lạy DI VR:  g5 thực hiện ° mm .  gi  Lam | ' | T3. # + * 4 * .°À",
                "image": "IMG_20260818_163009.jpg",
                "options": [
                    "A: # ˆ  KH '- Chỉ địa phương __B; Chính phú giao chỉ tiểu cho các bộ.  Tớ) _ 8n địa phương.  ggT L 0h  Tên,",
                    "D: Chỉ quân đội. Sẽ tấu Tổ ‡"
                ],
                "correctIndex": 3
            },
            {
                "id": "58",
                "question": "Một tr0on§ những biện pháp để %3 dựng lực Iưÿ\"b vũ trang \"” cm Việt Nam fI0HŠ giai doan mới là: — se Đã *A \"3y lai SƠ 7. ` .ì TT",
                "image": "IMG_20260818_163023.jpg",
                "options": [
                    "B: Thực hiện nghiêm túc v2 đây du các = chính sách của Đảng. Nhà nước đổi với T lực lượng vũ trang nhân dân B4 ”"
                ],
                "correctIndex": 1
            },
            {
                "id": "59",
                "question": "Một fr0HŠ những nội dun§ xay dựn§ thê trận quö€ P cả +  gr175 ninh nhân dân là:  K78 K75 K7 ( K55",
                "image": "IMG_20260818_163036.jpg",
                "options": [
                    "B: Tổ chức phòng thú dân sự. kết hợp cải E15 n tạo địa hình với xây dựng hạ tâng  C4« ll  Cứ HỆ  “1á  TẾ ° v ” ="
                ],
                "correctIndex": 1
            },
            {
                "id": "60",
                "question": "Đặc frưn§ €9 bản, quan ff0 nhất nhât cua một quộc 8! là ØÌ: Hs T5 Tã m : Ẳ Ẩ . r§",
                "image": "IMG_20260818_163049.jpg",
                "options": [
                    "A: Chủ quyền quoc #14 B- Quyền lực công côn Í TR 5 Ị ñ ¬ _ : _-.  > `&"
                ],
                "correctIndex": 0
            },
            {
                "id": "61",
                "question": "Theo qu^\" điểm của chủ nghĩa Mác-LênIM Y€ bán chât của € ien _ tranh: T5 TT 3 | ~",
                "image": "IMG_20260818_163110.jpg",
                "options": [
                    "D: Là kế tục chính trị bằng thủ uc chính trị băng thủ đoạn bạo + ` đe) ^ @ @ Đáp Án  ()"
                ],
                "correctIndex": 3
            },
            {
                "id": "62",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_163128.jpg",
                "options": [
                    "D: Thu hút đông đảo quan chúng nhân ¿3   dân tự giác tham gia phong trào - ` (me Đáp Án 2"
                ],
                "correctIndex": 3
            },
            {
                "id": "63",
                "question": "“TänŠ cường sự lãnh đạo của Đảng, sự quản lý của Nhà nước; trách  h —. TA J/A\\ k¿ Ẫ L2 * ˆ ˆ s .”. ˆ TP nhiệm (riên khai thực hiện của cơ qu^h: (ð chức Ya nhân dân đái với xâY dựng m— nên quốc phòn§ toàn dân an ninh nhân dân” là một nội dun§ củ",
                "image": "IMG_20260818_163140.jpg",
                "options": [
                    "B: Biện pháp xây dựng n°e? quốc phòng T8 toàn dân an ninh nhân 66: toàn dân an ninh nhân dân TT TẾ lá hi vỊ 'D a Iuôc phòng"
                ],
                "correctIndex": 1
            },
            {
                "id": "64",
                "question": "Chiến tranh nhần dần b0 Y€ Tổ quốc nhăm báo vệ điều gì? E8 K28 K58 ER | cà | [c2 | gam Cầu lá [ c1 guaN",
                "image": "IMG_20260818_163148.jpg",
                "options": [
                    "C: Độc lậ hủ À Ẫ £ ập, chủ quyền, thông nhât, toàn Cá vẹn lãnh thô của Tổ quốc Lrnh tế <1Íĩñ1\"1 t qOỌc phòng lu ng.. — — b` § t. _--- $o£Ð ` .‹Ặ- Đáp Án  () b1« ="
                ],
                "correctIndex": 2
            },
            {
                "id": "65",
                "question": "Một tron£ những biện pháp xây dựnŠ tực lượng q f Về: Cía * ị Chế | IV (a9 ¿| Cat9 Í Chl0 | : — Cá / Ca l7 Cứu |1 - Của l4 Cwml* | Kn C2",
                "image": "IMG_20260818_163200.jpg",
                "options": [
                    "D: Thực hiện chế độ chính sá TT tên chê độ chính , Cai Í 2 Ợ _ sách cho dân  . : €mœ> — Í “ € € p ()"
                ],
                "correctIndex": 3
            },
            {
                "id": "66",
                "question": "Luật Biên giới quôc 81+ cúa Việt Nam nam 2003 xác định: | can | J) ( ¡ llì‹ lÌ1 Á i1 ‹ [can can ° r kệ , ˆ A4 SA Ôi y/Ÿ)",
                "image": "IMG_20260818_163219.jpg",
                "options": [
                    "C: Xây dựng, quản lý, bảo vệ biển giới ân giới đu nh quốc gia, là sự nghiệp của toàn dân do an cINNG ` ` ; Ấ Á ° :  lan. cua qQuAaT) : Cần 18 Nhà nước thông nhật quản lý. K-- . fuan đỌI va ¡ SE. ước thông nhât quản lš  r _—n, Đáp Án  () Bà. k yu HINI)"
                ],
                "correctIndex": 2
            },
            {
                "id": "67",
                "question": "Đặc khu Trườn§ Sa thuộc tỉnh, thành phô nào của Việt Nam? KH KR K58 Là | RE [cà | Cấu Ì5 cà |",
                "image": "IMG_20260818_163227.jpg",
                "options": [
                    "D: Tỉnh Khánh Hoà `& . qaœb"
                ],
                "correctIndex": 3
            },
            {
                "id": "68",
                "question": "Việc frAHE bị vũ khí cho dân quân tự vệ đo: Ì",
                "image": "IMG_20260818_163324.jpg",
                "options": [
                    "D: Bộ trướng Bộ Ẫ N T ữ E> “hằẼẺ Ø @ Đáp Án ()"
                ],
                "correctIndex": 3
            },
            {
                "id": "69",
                "question": "Tiêm lực quốc phòng 41 ninh là:  -  P h . À ˆ ˆ \"`  —",
                "image": "IMG_20260818_163334.jpg",
                "options": [
                    "B: Khả năng vẻ nhân lực. vật lực. tâI  , , ˆ Ẫ .^ °Ð^  - chính có thê huy động đề thực hiện nhiệm  vụ quốc phòng 4ñ ninh & map) ` ‹- Ũ"
                ],
                "correctIndex": 1
            },
            {
                "id": "70",
                "question": "Một tT0\"Š những nội du bảo đảm trật ft› an toàn Xã hôi: : Ñ",
                "image": "IMG_20260818_163346.jpg",
                "options": [
                    "A: Phòng. chóng tội phạm xâm phạm trật _ -  VỀ  ¬— í 6 Q ñ :i To :"
                ],
                "correctIndex": 0
            },
            {
                "id": "71",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_163423.jpg",
                "options": [
                    "B: Là điều kiện tạo sức mạnh vật chât cho —— nên quốc phỏng toàn dân an ninh nhân “¡m  © Đáp Án  {}  —\" e"
                ],
                "correctIndex": 1
            },
            {
                "id": "72",
                "question": "Lực lượn§ vũ trang nhân dân là lực lượn: [cu | [cuc Của 7 la :. 3 ° k' Ậ e LẠ * ~ ˆ =",
                "image": "IMG_20260818_163442.jpg",
                "options": [
                    "B: Nông côt của quỐC phòng toàn dân. an — ninh nhân dân và chiên tranh nhân dân Của l1  Cả l1  Cal4  1S j wÍ BẾP” š j1  ặ ˆ @ @ Đáp Án  (J"
                ],
                "correctIndex": 1
            },
            {
                "id": "73",
                "question": "“Phần Yunệ chiến lược về qu0€ phòng an ninh kết hợp với YHHE kinh - S—/ tếtrên cơ sở quỷ hoạch các vùng dân cư theo nguyên tắc DÄ0 VỆ đi đôi với XÂY | Ấ : NI TT A4 : ĐT dựng đãt nước” là một nội dung €4: ca? Í Cát | Ciel1 j Cái! ( giứ | J. Ì “| - Xâ Ấ HẠ } SỰ VỆ” E -",
                "image": "IMG_20260818_163459.jpg",
                "options": [
                    "C: Xây dựng thê trận quốc phòng toàn à\\ L : : : ề Ú"
                ],
                "correctIndex": 2
            },
            {
                "id": "74",
                "question": "Một (rung những biện pháp xây dựng lực 0056 vũ trang nhân dân l8. -Cá« Cáu l3 : : Cáo l4 C@l§ j : Củlê Ì L.",
                "image": "IMG_20260818_163515.jpg",
                "options": [
                    "C: Xây dựng đội ngũ cán bộ lực lượng vũ ÿ ]I{lclll1 Ìt VI \\ HO Czl1ll tì) Chien sv CÔ kr$ Cáo l# trang nhân dân có phâm chất, năng lực tôt HẬU, VINH SN trình độ chuyên == Của ‡Í Á ÿ  6 ® @ Đáp:An ( SE IlseniltUbee Š ' ^ #604 0NG uy NỆ"
                ],
                "correctIndex": 0
            },
            {
                "id": "75",
                "question": "Một trong nhữn§ nội dung xây dựn§ và báo vệ biên giới quôc É1* là: Ca $ | C6 | Của 7 Của | i | Bế: , Cía Ì9 | LIC]] Của lì Cáo l2 Ca Ì! twl4 | Z5/8Ä[",
                "image": "IMG_20260818_163548.jpg",
                "options": [
                    "C: Tăng cường hợp tác nhiề ni BÊ rờng hợp tác nhiều mặt nhẫm c=S} ‹¡y dịng biên siới hoà bình, hữu nghị, ôn lối ngoạ _—. định lâu dài. hề giới ° ís?9 : ký j Ậ 9 06 v"
                ],
                "correctIndex": 2
            },
            {
                "id": "76",
                "question": "lại những nước nghèo, nước nhó, chậm phát triên; YIệt két hợp kinh  tế với quốc phòng như thế nào?  chứ |  Cíu? |  s1 |  n |",
                "image": "IMG_20260818_163606.jpg",
                "options": [
                    "B: Càng phải kêt hợp chặt chế, hiệu quả  nh _  s hơn nữa giữa kính tế với quốc phòng  lỄ)  4 j  Ni(C(‹(  H : == ÐN ‹N: Đáp Án  ()  hiện: r2"
                ],
                "correctIndex": 1
            },
            {
                "id": "77",
                "question": "Tính hiện đại {0E chiến tranh nhân dân bảo vệ tô quoc Ø Việt Nam TỔ được thê hiện Ø chủ: (C®# | (6 | (Ca? Í Cáo 8 .'LA * Ầ , * . , 5",
                "image": "IMG_20260818_163617.jpg",
                "options": [
                    "A: Hiện đại về vũ khí, trang bị, trí thức và lấ  -anø bị hiện đại đề tiên — nghệ thuật quân sự. ni (Ciali  Ca l1 Câu lá Cwlt Cialá  Ca ÌV : - f : Ị : (Cu l#  hi (ƠI TỊCH Cía 79 “x21 h ¿ở Ø 6 Đáp Án  ()"
                ],
                "correctIndex": 0
            },
            {
                "id": "78",
                "question": "Lực lượng có chức năng làm tham mưu cho Đ4H§: Nhà nước Y€ bảo VỆ š . F4 Ä - - ˆ ` ~ễ .. ` TS — an ninh quộc 8!⁄*› báo đảm trật tự; 20 toàn xã hội là: Ca§ | Ca 6 (la? ( (Các 8 | (Cia? 4 Củ | C11 | (ial! | Cíal4 | (1S Í Cíal6 | T",
                "image": "IMG_20260818_163654.jpg",
                "options": [
                    "C: Công an nhân dân âu Ì — mÍ ụ xen đe) ¬ \"g4 :"
                ],
                "correctIndex": 2
            },
            {
                "id": "79",
                "question": "?: Chủ tịch Hô Chí Minh x‹ định nghĩa YŠ› Ũ : =< về bảo vệ tô qu0",
                "image": "IMG_20260818_163709.jpg",
                "options": [
                    "C: Của $ Ca,  Cia8 ˆ Ca?  (4ø lũ _ Câu lÌ C?a ? Cal3  Câu lá Của Ì5 Của lé _ ` ^y Tà tử ‹ ; ni",
                    "D: Là nghĩa vụ thiêng liêng. là trách Sa nhiệm của mọi công dân Việt Nam. ĩ Cáug10 ( vànế ="
                ],
                "correctIndex": 3
            },
            {
                "id": "80",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_163804.jpg",
                "options": [
                    "D: Bộ phận của cuộc đâu tranh giai câp.  ễỶŸ. : i ' ì đầu tranh dân tộc lj 8 9 )  2 C2 Đáp Án  (J n 2 @ @ xã ssAo -"
                ],
                "correctIndex": 3
            },
            {
                "id": "81",
                "question": "Tô chức biên chế lực lượng Y8 (rang nhân dân cần phâ!: TB * | Ị s Ậ L4 \\ M + ° lÑ_",
                "image": "IMG_20260818_163815.jpg",
                "options": [
                    "C: xuất phát từ hoàn cảnh. điều kiện cụ 1.2 kế :   thê của đât nước xế: âm mưu - _ hé . ¡GỠ € Đáp Án ()"
                ],
                "correctIndex": 0
            },
            {
                "id": "82",
                "question": "TI0ễ chiến lược quẦn $#› Đảng ta đã chỉ đạo phươn§ thức flen hành — | chiến tranh là: Cố | Ca? | (Câu $ l Cá? Thế Ì ¡ Của l0 : D tac chiến cua bô đội chủ [tực Cai? | : cà | Căn lá Của l* Cia lề | : .h",
                "image": "IMG_20260818_163856.jpg",
                "options": [
                    "D: Chiến tranh nhân dân kết hợp øì _IÐ phương với Thun á 2È LÍ ng „l9  n * S. ls oàn chủ lực ) 1"
                ],
                "correctIndex": 3
            },
            {
                "id": "83",
                "question": "Bao VỆ chủ nghĩa Mác-LÊNH; tư t _ c . lõi củ",
                "image": "IMG_20260818_163907.jpg",
                "options": [
                    "D: Bảo vệ an ninh dân tộc, tôn g1ao H ` ng) / Đáp Án  “7 ®6 Iz"
                ],
                "correctIndex": 3
            },
            {
                "id": "84",
                "question": "B10 Y€ chủ nghĩa Mác-LônIn, tư ư0nÈ : CÍ lõi củ",
                "image": "IMG_20260818_163909.jpg",
                "options": [
                    "A: Bảo vệ an ninh tư tưởng - văn hóa nh thô quốc #14 & (suò Z) ku œ="
                ],
                "correctIndex": 0
            },
            {
                "id": "85",
                "question": "ổ: Một tron những nội dung XâX dựng Y^ bảo vệ biên 6101 qu0c 1° Cán S |  Ciuế | Cá? |  - Ẩ* F‹ ˆ Ï lệ« ˆ =",
                "image": "IMG_20260818_163926.jpg",
                "options": [
                    "B: Phối hợp đấu tranh quản sự với bảo  : Ai  x lở , ° ˆ ` ~ — đảm an ninh chính trị - trật tự 4ñ toàn xã = hội. .” j giá —ÉỐ -  . 1Ø giác  & == *  Đáp Á © 6 :"
                ],
                "correctIndex": 1
            },
            {
                "id": "86",
                "question": "ĐỀXIY dựng và bả0 YỆ chú quyên lãnh thô, biên giới quöC Š ph. công dân Việt Nam phil: : sâu $ íuố “a7 r ` `: : B- Có trách nhiệm tham øgia xây dựng và “Sĩ",
                "image": "IMG_20260818_163939.jpg",
                "options": [
                    "A: Có nghĩa vụ tham 614 X22 dựng và bảo li ŸY... “vn MI'- xm9y Thả \\.mtrrrpiNBETviT A8 báo vệ chủ quyển lãnh thô, biên ø101 quoc vệ chủ quyên lãnh thỏ, biên giới quốc 814.   _ _ : : g1a. l2 Ề 1 _ : I xếT man",
                    "D: Có nghĩa vụ, trách nhiệm tham g1a Xây giới qUÔC Ø14. ñ ^ pAn"
                ],
                "correctIndex": 0
            },
            {
                "id": "87",
                "question": "”Ủ: Đề xây dựnš và bảo vệ chủ q13 ên anh f9; c7 công dân Việt Nam phât: cua$ | Của 7 Cáa lỡ Cøa ìl (C& l1 (Ck& l1 (Cøa lá C& ]Ý : : | Cø lé",
                "image": "IMG_20260818_163951.jpg",
                "options": [
                    "D: Có nghĩa VỤ. trách nhiệm tham gia xây Sỉ dựng và bảo vệ chủ À¬ lãnh thô. biê = : chủ quyen ãnh thô. biên  w&Ì ệm Của ¡9 gIƠI quoc g1. H) Cua 29 Của ?Ì `\\ Ẵ P Hà - đ _—~ `N— — 7 : \" l"
                ],
                "correctIndex": 3
            },
            {
                "id": "88",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_164010.jpg",
                "options": [
                    "D: Chiến lược của cách mạng Việt Nam  Ca l9 ‹ \" Cáo? ¡ ñ Cáø2l  ì C12  \"¬`` @@) M -“ Đáp Án . s."
                ],
                "correctIndex": 3
            },
            {
                "id": "89",
                "question": "Biên 819 quốc gia tT€\" không được Xât định độ €39 như thê nào? Cáa 6 Ca? | Cía§ | ; z8Ä",
                "image": "IMG_20260818_164032.jpg",
                "options": [
                    "A: Chưa có 4u gia nào quY định độ ca0 Cáal2  Cial3  Cá l4  Cá c!S  Cáeló  C7  Cáa?9  Bị Chi  4 x h rị .b@€6 Đáp Án  ()"
                ],
                "correctIndex": 0
            },
            {
                "id": "90",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_164046.jpg",
                "options": [
                    "A: Quandm phát huy SỨC mạnh thời  Cø l9  : '- C3141 : KT r5 E25 Cil4  CálŠ  J7  : Q i9 Ì ` hổ Sun .= 1H ị \\ : Kư PP C1 `  a 6 Ô6 Đáp Án _ (J"
                ],
                "correctIndex": 0
            },
            {
                "id": "91",
                "question": "The0 qua\" điểm của chủ nghĩa Mác-Lên thì quần đội manŠ bản K8 chất củ",
                "image": "IMG_20260818_164058.jpg",
                "options": [
                    "A: Quân đội mang bản chất của ø141 CÄP: _  gr7# AC hả nước đã tô chức, nuôi dưỡng Vẻ Quân đội mang bản c1) E. g1a1 CAP Củal4  Cøe l$  Cíal6  ị Ụ Cñl7  lạai Củ 18  :  hat cua Ø81aI1 ca Cial?  ID DƯC DỌC lối S“Ä Cás?9  Hỷ Cia22  ^` me LÌ œ @ © Đáp Án  (J"
                ],
                "correctIndex": 0
            },
            {
                "id": "92",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_164109.jpg",
                "options": [
                    "B: Bảo đảm sức mạnh của quản đội, đáp m\" ứng yêu cầu BVTQ VNXHCN ra)  ía lá 1S ! ý lé l PHM  Ậ LLVTNH B H) $ :"
                ],
                "correctIndex": 1
            },
            {
                "id": "93",
                "question": "Nộidunghuẩn luyện lực lượng dự bị đẺ\"B VIÊN ng K58 [cán | [ca | [cu | x W3 * › S4 ——",
                "image": "IMG_20260818_164122.jpg",
                "options": [
                    "C: Kỹ thuật bộ binh, binh chủng. chiên ˆ ˆ .Ã _ ` ị ' ra thuật, hậu cần, chống “diễn biên hòa - Chỉ kỹ thuật bộ binh \"= Cia l$ bình”. Hị Cáu19  ` b Cia22  ^>` G0) () 9 SĨ số: ?N"
                ],
                "correctIndex": 2
            },
            {
                "id": "94",
                "question": "Đôi xâm p”4!\" _  K",
                "image": "IMG_20260818_164139.jpg",
                "options": [
                    "A: Gián điệp. P  [cai   EETR  [ni  [ can,  [on  Em s Cáe19   Á `  Câu ?l Ỹ  Cảu2?  ^` 0 5 ~ - .* :  @6 9 mg ng 2051016"
                ],
                "correctIndex": 0
            },
            {
                "id": "95",
                "question": "Theo tư tướng Hô Chí Minh. Quân đôi nhân dân Việt Nam: CimŠ | (Câuế6 | ca KT",
                "image": "IMG_20260818_164207.jpg",
                "options": [
                    "A: Mang bản chât #14! cấp công nhân. . bản chất nông lân Cáøll  Cáo l ị Cáa l3 Cia lá Cíal$  Cia lồ ŒM  Câa 1? ` : — Cá?  Hị Ca ?l ị ý ỳ : am®6 Đáp Án  (J"
                ],
                "correctIndex": 0
            },
            {
                "id": "96",
                "question": "Khởi nghĩa của Hai Bà Tr diễn ra vÀ0:  ƠI ST a Hai Bà Trưng 6c? ra vào:  Cá § |  Chế |  Ca  Cin§ |  ' TÀI  â« ìÐ | M Ạ ` ˆ ụ x",
                "image": "IMG_20260818_165134.jpg",
                "options": [
                    "B: Mùa xuân năm 40 le 12  H  4  I%  tế  :"
                ],
                "correctIndex": 1
            },
            {
                "id": "97",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_165154.jpg",
                "options": [
                    "D: Chiến tranh nhân dân kết hợp giữa địa  phương với các binh đoàn chủ lực bệ"
                ],
                "correctIndex": 3
            },
            {
                "id": "98",
                "question": "Đâu là sự kết hợp kinh (ế với qu0€ phòng 30 ninh: g1 Lo: | | TẾ Cảnlừ | T7 Ai | ígl§ | viế | ( la\" LIC TU ( ƒ ' _ x nIt . ˆ Ẩ THIÊN",
                "image": "IMG_20260818_165206.jpg",
                "options": [
                    "D: Tăng lực lượng dự bị, giảm quân $Ố : cmg thường trực ) \"` § ` “am }  PUÊ"
                ],
                "correctIndex": 3
            },
            {
                "id": "99",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_165217.jpg",
                "options": [
                    "B: Là kế tục chính trị băng thủ đoạn bạo can  lực. TN ï Cil! Í C14  Củml$ Ì Của l9 ( cua mội g1al câp. on Củ 9  th C1 Ì 4 Ỷ Câm?1 Ì P` 5 : => ® Ø @© Đáp Án"
                ],
                "correctIndex": 1
            },
            {
                "id": "100",
                "question": "Phí két hợp kháng chiên với XâY dựn§: vựa chiến đầu vừa 59T XUẾ `  =c nà trong nữ T U05507 TPEPEEE m",
                "image": "IMG_20260818_165226.jpg",
                "options": [
                    "D: Cuộc chiến tranh rât ác liệt tôn thất vẻ  _ Ca  4 NHI * * zhn€ cai SẺ GÀ siẲ / P v? VẺ  s người và vật chất rất lớn. = €š« 10 Ệ cà?!  ặ  ha606~< -_ Mu -"
                ],
                "correctIndex": 3
            },
            {
                "id": "101",
                "question": "Một ff0Hễ những biện pháp *°3 dựng lực lượn§ an Cia(4 | ° : Cis$ | Cigế | Của? | Cáa l0 : Cøl2 | Cíai4 Ì Cá l§ ¿ Cl lê ° Ạ A* HN 2 ˆ ~ Ti TP _",
                "image": "IMG_20260818_165245.jpg",
                "options": [
                    "D: Xây dựng đội ngu can bộ lực lượng vũ =T trang nhân dân có phẩm chất, năng lực tốt T Của l2 L  Cis?0  :  9 Wj m9 06 uy, XS"
                ],
                "correctIndex": 3
            },
            {
                "id": "102",
                "question": "“Tính øgAY 9 quyết liệt: phức taJ› lâu dài cua bảo vệ an ninh quộc 6: L—~ bảo đảm trật tự; 21 toàn xã hội” là: Em [on | ¬",
                "image": "IMG_20260818_165259.jpg",
                "options": [
                    "C: Bộ phận của cuộc đấu tranh giai TẤN",
                    "D: Bộ phận quan   Fax; (hà nước và Nhân dân * _ \\( : : Cáo 2? >` œ0 tị"
                ],
                "correctIndex": 2
            },
            {
                "id": "103",
                "question": "Theo qua? điểm của chủ nghĩa Mác Lênin thì }: Của 4 siátrTỷ cCñn$ | (bế | C&? Ì — : AI sr$ ' 4 x H “11 ` C&ll | Cø l? C® l9 | ,: keo m Cøy HÀ Cà | , ` | = 5Ä",
                "image": "IMG_20260818_165316.jpg",
                "options": [
                    "C: là kế tục của chính trị băng những :j :ac mục tiêu kính tế bằng thủ CwÏl? ! .ˆ^ : ME cœÍ9   C3  C# 1l _ 1 H <~. : s66"
                ],
                "correctIndex": 0
            },
            {
                "id": "104",
                "question": "Sức mạnh bảo vệ tô quôc XÃ hội chủ nghĩa theo tư tưữ\"ỗ HC gr78 Minh: Lo, g8 Lo | [ Í M , Ẫ F‹ LẢ KH |A'l‹ức manh của nên quốc phong 09\"",
                "image": "IMG_20260818_165326.jpg",
                "options": [
                    "B: Là sức mạnh tông hợp: kêt hợp sức KEOTR KT Km KT  cà   ã ò C3?  Á 6 m 1 ‹ N<« Ú"
                ],
                "correctIndex": 1
            },
            {
                "id": "105",
                "question": "Phươn§ châm xây dựn§ dân quân tự Y€ là Ø1: Ch",
                "image": "IMG_20260818_165332.jpg",
                "options": [
                    "B: Vững mạnh. rộn§ khắp. coi trọnẻ chât Chlt  l ‹ , Cai!  lượng là chính. cœU  Cial9  Cá  Cia là Cău lế Í \"ằ.. ` “CâmÌ9  Hị Cảm 18 : Câu 21  Á § ` Hị rỉ # + * PC #"
                ],
                "correctIndex": 1
            },
            {
                "id": "106",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_165346.jpg",
                "options": [
                    "C: Học Phân Í Học Phân 2 : \". 2£)  :Âm củ - szhĩa Mác-Lên chiến tranh DN. ¬ ca Câu 55: Theo qu2^n điểm của chủ nghĩa Mác-L€8!\"› Cá C#& l C46? j Cja 12 Cá Ì Ca L6 = ¿© ¡ khôn; - Cuộc đấu tranh vũ trang nhăm đạt mục  : ị : ] l l , , : s Ỉ ch, # địch chính trị 5 4 , Sệ% gi e2 Tà gg] C4 _-"
                ],
                "correctIndex": 0
            },
            {
                "id": "107",
                "question": "Không tìm thấy nội dung câu hỏi",
                "image": "IMG_20260818_165435.jpg",
                "options": [
                    "B: B  ke â an ninh dân lộc, t01 6\""
                ],
                "correctIndex": 1
            },
            {
                "id": "108",
                "question": "Dân quân tự vệ ĐIên có nhiệm vụ 8Ì? - K8 E178 Chị | Cứ H j ‡« l§ —",
                "image": "IMG_20260818_165445.jpg",
                "options": [
                    "C: Làm nhiệm vụ trên hải đảo. vùng biển Việt Nam. D- Chi huân luyện quan Sự : = — ˆ : Ỹ xù &) h A66 z h"
                ],
                "correctIndex": 2
            },
            {
                "id": "109",
                "question": "Thê nà0 là chú quy€n 4 E— làm chủ một cách độc lập B- Là quyền thiểnE liêng mọi vân đề chính g1 \"êm ch t tủ về mọi mặt lập pháp trị. kinh tê, văn hoa - Xã hội do quOC 814 G12 | Ch lớ | đe Tế | | À X4. l6. (Ì KỈ: “ịỊ.L ClIàauyn|",
                "image": "IMG_20260818_165507.jpg",
                "options": [
                    "D: Là quyên tự quyết định mọi vân đê đôi — tronø pham vi lãnh thô của mini nội, đôi ngoại của quöc #14. § TT : 51 À Ỷ :.øm&€®@®Ô~z” BD Zc M Rmnrrmre H dở (Vị WW Q) ENG U, : Rạ"
                ],
                "correctIndex": 3
            }
        ]
    },
};
